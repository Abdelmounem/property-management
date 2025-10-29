package com.example.propertymanager.service;

import com.example.propertymanager.dto.PropertyDTO;
import com.example.propertymanager.model.Property;
import com.example.propertymanager.model.PropertyStatus;
import com.example.propertymanager.model.PropertyType;
import com.example.propertymanager.repository.PropertyRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class PropertyService {
    private final PropertyRepository propertyRepository;

    public PropertyService(PropertyRepository propertyRepository) {
        this.propertyRepository = propertyRepository;
    }

    @Transactional(readOnly = true)
    public List<PropertyDTO> getAllProperties() {
        return propertyRepository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public Optional<PropertyDTO> getProperty(Long id) {
        return propertyRepository.findById(id).map(this::toDTO);
    }

    @Transactional
    public PropertyDTO createProperty(PropertyDTO dto) {
        try {
            Property property = toEntity(dto);
            Property saved = propertyRepository.save(property);
            return toDTO(saved);
        } catch (Exception e) {
            throw new RuntimeException("Failed to create property: " + e.getMessage(), e);
        }
    }

    @Transactional
    public Optional<PropertyDTO> updateProperty(Long id, PropertyDTO dto) {
        return propertyRepository.findById(id).map(existing -> {
            existing.setAddress(dto.getAddress());
            existing.setType(PropertyType.valueOf(dto.getType().toUpperCase()));
            existing.setStatus(PropertyStatus.valueOf(dto.getStatus().toUpperCase()));
            existing.setPurchaseDate(dto.getPurchaseDate());
            existing.setPrice(dto.getPrice());
            Property saved = propertyRepository.save(existing);
            return toDTO(saved);
        });
    }

    @Transactional
    public boolean deleteProperty(Long id) {
        if (!propertyRepository.existsById(id)) return false;
        propertyRepository.deleteById(id);
        return true;
    }

    private PropertyDTO toDTO(Property property) {
        PropertyDTO dto = new PropertyDTO();
        dto.setId(property.getId());
        dto.setAddress(property.getAddress());
        dto.setType(property.getType().name());
        dto.setStatus(property.getStatus().name());
        dto.setPurchaseDate(property.getPurchaseDate());
        dto.setPrice(property.getPrice());
        return dto;
    }

    private Property toEntity(PropertyDTO dto) {
        Property property = new Property();
        property.setAddress(dto.getAddress());
        if (dto.getType() != null && !dto.getType().isEmpty()) {
            try {
                property.setType(PropertyType.valueOf(dto.getType().toUpperCase()));
            } catch (IllegalArgumentException e) {
                throw new RuntimeException("Invalid property type: " + dto.getType() + ". Valid values are: RESIDENTIAL, COMMERCIAL");
            }
        } else {
            property.setType(PropertyType.RESIDENTIAL); // Default value
        }
        if (dto.getStatus() != null && !dto.getStatus().isEmpty()) {
            try {
                property.setStatus(PropertyStatus.valueOf(dto.getStatus().toUpperCase()));
            } catch (IllegalArgumentException e) {
                throw new RuntimeException("Invalid property status: " + dto.getStatus() + ". Valid values are: OCCUPIED, VACANT");
            }
        } else {
            property.setStatus(PropertyStatus.VACANT); // Default value
        }
        
        property.setPurchaseDate(dto.getPurchaseDate());
        property.setPrice(dto.getPrice());
        return property;
    }
}
