package com.example.propertymanager.service;

import com.example.propertymanager.dto.MaintenanceTaskDTO;
import com.example.propertymanager.model.MaintenanceStatus;
import com.example.propertymanager.model.MaintenanceTask;
import com.example.propertymanager.model.Property;
import com.example.propertymanager.repository.MaintenanceRepository;
import com.example.propertymanager.repository.PropertyRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class MaintenanceTaskService {
    private final MaintenanceRepository maintenanceRepository;
    private final PropertyRepository propertyRepository;

    public MaintenanceTaskService(MaintenanceRepository maintenanceRepository, PropertyRepository propertyRepository) {
        this.maintenanceRepository = maintenanceRepository;
        this.propertyRepository = propertyRepository;
    }

    @Transactional(readOnly = true)
    public List<MaintenanceTaskDTO> getAllTasks() {
        return maintenanceRepository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public Optional<MaintenanceTaskDTO> getTask(Long id) {
        return maintenanceRepository.findById(id).map(this::toDTO);
    }

    @Transactional
    public Optional<MaintenanceTaskDTO> createTask(MaintenanceTaskDTO dto) {
        try {
            MaintenanceTask task = toEntity(dto);
            if (dto.getPropertyId() != null) {
                Optional<Property> property = propertyRepository.findById(dto.getPropertyId());
                if (property.isEmpty()) {
                    throw new RuntimeException("Property with ID " + dto.getPropertyId() + " not found");
                }
                task.setProperty(property.get());
            }
            MaintenanceTask saved = maintenanceRepository.save(task);
            return Optional.of(toDTO(saved));
        } catch (Exception e) {
            return Optional.empty();
        }
    }

    @Transactional
    public Optional<MaintenanceTaskDTO> updateTask(Long id, MaintenanceTaskDTO dto) {
        return maintenanceRepository.findById(id).map(existing -> {
            existing.setDescription(dto.getDescription());
            if (dto.getStatus() != null && !dto.getStatus().isEmpty()) {
                try {
                    String status = dto.getStatus().replace(" ", "_").toUpperCase();
                    existing.setStatus(MaintenanceStatus.valueOf(status));
                } catch (IllegalArgumentException e) {
                }
            }
            existing.setScheduledDate(dto.getScheduledDate());
            if (dto.getPropertyId() != null) {
                propertyRepository.findById(dto.getPropertyId()).ifPresent(existing::setProperty);
            }
            MaintenanceTask saved = maintenanceRepository.save(existing);
            return toDTO(saved);
        });
    }

    @Transactional
    public boolean deleteTask(Long id) {
        if (!maintenanceRepository.existsById(id)) return false;
        maintenanceRepository.deleteById(id);
        return true;
    }

    private MaintenanceTaskDTO toDTO(MaintenanceTask task) {
        MaintenanceTaskDTO dto = new MaintenanceTaskDTO();
        dto.setId(task.getId());
        dto.setDescription(task.getDescription());
        dto.setStatus(task.getStatus().name().replace("_", " "));
        dto.setScheduledDate(task.getScheduledDate());
        dto.setPropertyId(task.getProperty() != null ? task.getProperty().getId() : null);
        return dto;
    }

    private MaintenanceTask toEntity(MaintenanceTaskDTO dto) {
        MaintenanceTask task = new MaintenanceTask();
        task.setDescription(dto.getDescription());
        if (dto.getStatus() != null && !dto.getStatus().isEmpty()) {
            try {
                String status = dto.getStatus().replace(" ", "_").toUpperCase();
                task.setStatus(MaintenanceStatus.valueOf(status));
            } catch (IllegalArgumentException e) {
                throw new RuntimeException("Invalid maintenance status: " + dto.getStatus() + ". Valid values are: PENDING, IN_PROGRESS, COMPLETED");
            }
        } else {
            task.setStatus(MaintenanceStatus.PENDING); // Default value
        }
        
        task.setScheduledDate(dto.getScheduledDate());
        return task;
    }
}
