package com.example.propertymanager.mapper;

import com.example.propertymanager.dto.MaintenanceTaskDTO;
import com.example.propertymanager.model.MaintenanceTask;
import com.example.propertymanager.model.MaintenanceStatus;
import org.springframework.stereotype.Component;

@Component
public class MaintenanceMapper {
    
    public MaintenanceTaskDTO toDTO(MaintenanceTask task) {
        if (task == null) {
            return null;
        }
        
        MaintenanceTaskDTO dto = new MaintenanceTaskDTO();
        dto.setId(task.getId());
        dto.setDescription(task.getDescription());
        dto.setStatus(task.getStatus().toString());
        dto.setScheduledDate(task.getScheduledDate());
        if (task.getProperty() != null) {
            dto.setPropertyId(task.getProperty().getId());
        }
        return dto;
    }

    public MaintenanceTask toEntity(MaintenanceTaskDTO dto) {
        if (dto == null) {
            return null;
        }
        
        MaintenanceTask task = new MaintenanceTask();
        task.setId(dto.getId());
        task.setDescription(dto.getDescription());
        task.setStatus(MaintenanceStatus.valueOf(dto.getStatus()));
        task.setScheduledDate(dto.getScheduledDate());
        return task;
    }
}