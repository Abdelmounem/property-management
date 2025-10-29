package com.example.propertymanager.service;

import com.example.propertymanager.dto.TenantDTO;
import com.example.propertymanager.model.Property;
import com.example.propertymanager.model.Tenant;
import com.example.propertymanager.repository.PropertyRepository;
import com.example.propertymanager.repository.TenantRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class TenantService {
    private final TenantRepository tenantRepository;
    private final PropertyRepository propertyRepository;

    public TenantService(TenantRepository tenantRepository, PropertyRepository propertyRepository) {
        this.tenantRepository = tenantRepository;
        this.propertyRepository = propertyRepository;
    }

    @Transactional(readOnly = true)
    public List<TenantDTO> getAllTenants() {
        return tenantRepository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public Optional<TenantDTO> getTenant(Long id) {
        return tenantRepository.findById(id).map(this::toDTO);
    }

    @Transactional
    public Optional<TenantDTO> createTenant(TenantDTO dto) {
        try {
            Tenant tenant = toEntity(dto);
            if (dto.getPropertyId() != null) {
                Optional<Property> property = propertyRepository.findById(dto.getPropertyId());
                if (property.isEmpty()) {
                    System.out.println("Warning: Property with ID " + dto.getPropertyId() + " not found. Creating tenant without property.");
                    tenant.setProperty(null);
                } else {
                    tenant.setProperty(property.get());
                }
            }
            Tenant saved = tenantRepository.save(tenant);
            return Optional.of(toDTO(saved));
        } catch (Exception e) {
            System.out.println("Error creating tenant: " + e.getMessage());
            e.printStackTrace();
            return Optional.empty();
        }
    }

    @Transactional
    public Optional<TenantDTO> updateTenant(Long id, TenantDTO dto) {
        return tenantRepository.findById(id).map(existing -> {
            existing.setName(dto.getName());
            existing.setEmail(dto.getEmail());
            existing.setPhone(dto.getPhone());
            existing.setLeaseStart(dto.getLeaseStart());
            existing.setLeaseEnd(dto.getLeaseEnd());
            existing.setPaymentStatus(dto.getPaymentStatus());
            if (dto.getPropertyId() != null) {
                propertyRepository.findById(dto.getPropertyId()).ifPresent(existing::setProperty);
            }
            Tenant saved = tenantRepository.save(existing);
            return toDTO(saved);
        });
    }

    @Transactional
    public boolean deleteTenant(Long id) {
        if (!tenantRepository.existsById(id)) return false;
        tenantRepository.deleteById(id);
        return true;
    }

    private TenantDTO toDTO(Tenant tenant) {
        TenantDTO dto = new TenantDTO();
        dto.setId(tenant.getId());
        dto.setName(tenant.getName());
        dto.setEmail(tenant.getEmail());
        dto.setPhone(tenant.getPhone());
        dto.setLeaseStart(tenant.getLeaseStart());
        dto.setLeaseEnd(tenant.getLeaseEnd());
        dto.setPaymentStatus(tenant.getPaymentStatus());
        dto.setPropertyId(tenant.getProperty() != null ? tenant.getProperty().getId() : null);
        return dto;
    }

    private Tenant toEntity(TenantDTO dto) {
        Tenant tenant = new Tenant();
        tenant.setId(dto.getId());
        tenant.setName(dto.getName());
        tenant.setEmail(dto.getEmail());
        tenant.setPhone(dto.getPhone());
        tenant.setLeaseStart(dto.getLeaseStart());
        tenant.setLeaseEnd(dto.getLeaseEnd());
        tenant.setPaymentStatus(dto.getPaymentStatus());
        return tenant;
    }
}
