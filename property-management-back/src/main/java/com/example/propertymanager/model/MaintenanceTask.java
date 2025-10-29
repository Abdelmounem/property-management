package com.example.propertymanager.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class MaintenanceTask {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String description;

    @Enumerated(EnumType.STRING)
    private MaintenanceStatus status;

    private LocalDate scheduledDate;

    @ManyToOne
    @JoinColumn(name = "property_id")
    private Property property;

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public MaintenanceStatus getStatus() { return status; }
    public void setStatus(MaintenanceStatus status) { this.status = status; }
    public LocalDate getScheduledDate() { return scheduledDate; }
    public void setScheduledDate(LocalDate scheduledDate) { this.scheduledDate = scheduledDate; }
    public Property getProperty() { return property; }
    public void setProperty(Property property) { this.property = property; }
}
