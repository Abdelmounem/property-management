package com.example.propertymanager.service;

import com.example.propertymanager.model.*;
import com.example.propertymanager.repository.MaintenanceRepository;
import com.example.propertymanager.repository.PropertyRepository;
import com.example.propertymanager.repository.TenantRepository;
import com.opencsv.CSVReader;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jakarta.annotation.PostConstruct;
import java.io.FileReader;
import java.io.Reader;
import java.math.BigDecimal;
import java.net.MalformedURLException;
import java.nio.file.Path;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;

@Service
@Transactional
public class DataIngestionService {

    private final PropertyRepository propertyRepository;
    private final TenantRepository tenantRepository;
    private final MaintenanceRepository maintenanceRepository;

    @Value("${app.data.files.path:./data}")
    private String dataPath;

    public DataIngestionService(PropertyRepository propertyRepository, TenantRepository tenantRepository, MaintenanceRepository maintenanceRepository) {
        this.propertyRepository = propertyRepository;
        this.tenantRepository = tenantRepository;
        this.maintenanceRepository = maintenanceRepository;
    }

    @PostConstruct
    @Transactional
    public void ingestData() {
        try {
            maintenanceRepository.deleteAll();
            tenantRepository.deleteAll();
            propertyRepository.deleteAll();

            Path base = Path.of(dataPath);
            Path propertiesCsv = base.resolve("properties.csv");
            try (Reader r = new FileReader(propertiesCsv.toFile()); CSVReader reader = new CSVReader(r)) {
                String[] header = reader.readNext();
                String[] line;
                DateTimeFormatter fmt = DateTimeFormatter.ofPattern("yyyy-MM-dd");
                Map<String, Property> propMap = new HashMap<>();
                while ((line = reader.readNext()) != null) {
                    Property p = new Property();
                    String propertyId = line[0];
                    p.setAddress(line[1]);
                    p.setType(PropertyType.valueOf(line[2].toUpperCase()));
                    p.setStatus(PropertyStatus.valueOf(line[3].toUpperCase()));
                    p.setPurchaseDate(LocalDate.parse(line[4], fmt));
                    p.setPrice(new BigDecimal(line[5]));
                    propertyRepository.save(p);
                    propMap.put(propertyId, p);
                }
                Path tenantsCsv = base.resolve("tenants.csv");
                try (Reader tr = new FileReader(tenantsCsv.toFile()); CSVReader tenantReader = new CSVReader(tr)) {
                    String[] tHeader = tenantReader.readNext();
                    String[] tline;
                    while ((tline = tenantReader.readNext()) != null) {
                        Tenant t = new Tenant();
                        t.setName(tline[1]);
                        t.setEmail("");
                        t.setPhone(tline[2]);
                        t.setLeaseStart(LocalDate.parse(tline[3], fmt));
                        t.setLeaseEnd(LocalDate.parse(tline[4], fmt));
                        t.setPaymentStatus(tline[5]);
                        Property associated = propMap.get(tline[6]);
                        if (associated != null) {
                            t.setProperty(associated);
                            associated.getTenants().add(t);
                            tenantRepository.save(t);
                            propertyRepository.save(associated);
                        }
                    }
                }
                Path maintenanceCsv = base.resolve("maintenance.csv");
                try (Reader mr = new FileReader(maintenanceCsv.toFile()); CSVReader mReader = new CSVReader(mr)) {
                    String[] mHeader = mReader.readNext();
                    String[] mline;
                    while ((mline = mReader.readNext()) != null) {
                        MaintenanceTask mt = new MaintenanceTask();
                        mt.setDescription(mline[1]);
                        mt.setStatus(MaintenanceStatus.valueOf(mline[2].replace(" ", "_").toUpperCase()));
                        mt.setScheduledDate(LocalDate.parse(mline[3], fmt));
                        Property associated = propMap.get(mline[4]);
                        if (associated != null) {
                            mt.setProperty(associated);
                            associated.getMaintenanceTasks().add(mt);
                            maintenanceRepository.save(mt);
                            propertyRepository.save(associated);
                        }
                    }
                }
            }

            System.out.println("Data ingestion completed");
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
