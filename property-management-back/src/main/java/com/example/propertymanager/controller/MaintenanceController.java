package com.example.propertymanager.controller;

import com.example.propertymanager.dto.MaintenanceTaskDTO;
import com.example.propertymanager.service.MaintenanceTaskService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.media.ExampleObject;

import java.util.List;

@RestController
@RequestMapping("/api/maintenance")
@Tag(name = "Maintenance", description = "Maintenance task management API")
public class MaintenanceController {
    private final MaintenanceTaskService maintenanceService;

    public MaintenanceController(MaintenanceTaskService maintenanceService) {
        this.maintenanceService = maintenanceService;
    }

    @GetMapping
    @Operation(summary = "Get all maintenance tasks", description = "Retrieve a list of all maintenance tasks")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Successfully retrieved maintenance tasks"),
        @ApiResponse(responseCode = "401", description = "Unauthorized access", 
                    content = @Content(schema = @Schema(type = "string", example = "Unauthorized access"))),
        @ApiResponse(responseCode = "403", description = "Forbidden access", 
                    content = @Content(schema = @Schema(type = "string", example = "Forbidden access"))),
        @ApiResponse(responseCode = "500", description = "Internal server error", 
                    content = @Content(schema = @Schema(type = "string", example = "Internal server error")))
    })
    public List<MaintenanceTaskDTO> list() {
        return maintenanceService.getAllTasks();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get maintenance task by ID", description = "Retrieve a specific maintenance task by ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Maintenance task found and returned"),
        @ApiResponse(responseCode = "400", description = "Invalid ID supplied", 
                    content = @Content(schema = @Schema(type = "string", example = "Invalid ID supplied"))),
        @ApiResponse(responseCode = "401", description = "Unauthorized access", 
                    content = @Content(schema = @Schema(type = "string", example = "Unauthorized access"))),
        @ApiResponse(responseCode = "403", description = "Forbidden access", 
                    content = @Content(schema = @Schema(type = "string", example = "Forbidden access"))),
        @ApiResponse(responseCode = "404", description = "Maintenance task not found", 
                    content = @Content(schema = @Schema(type = "string", example = "Maintenance task not found"))),
        @ApiResponse(responseCode = "500", description = "Internal server error", 
                    content = @Content(schema = @Schema(type = "string", example = "Internal server error")))
    })
    public ResponseEntity<MaintenanceTaskDTO> get(@PathVariable("id") Long id) {
        return maintenanceService.getTask(id)
            .map(ResponseEntity::ok)
            .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    @Operation(summary = "Create a new maintenance task", description = "Create a new maintenance task record")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Maintenance task created successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid input data", 
                    content = @Content(schema = @Schema(type = "string", example = "Invalid input data"))),
        @ApiResponse(responseCode = "401", description = "Unauthorized access", 
                    content = @Content(schema = @Schema(type = "string", example = "Unauthorized access"))),
        @ApiResponse(responseCode = "403", description = "Forbidden access", 
                    content = @Content(schema = @Schema(type = "string", example = "Forbidden access"))),
        @ApiResponse(responseCode = "500", description = "Internal server error", 
                    content = @Content(schema = @Schema(type = "string", example = "Internal server error")))
    })
    public ResponseEntity<MaintenanceTaskDTO> create(@RequestBody MaintenanceTaskDTO dto) {
        return maintenanceService.createTask(dto)
            .map(ResponseEntity::ok)
            .orElseGet(() -> ResponseEntity.badRequest().build());
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update a maintenance task", description = "Update an existing maintenance task by ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Maintenance task updated successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid input data", 
                    content = @Content(schema = @Schema(type = "string", example = "Invalid input data"))),
        @ApiResponse(responseCode = "401", description = "Unauthorized access", 
                    content = @Content(schema = @Schema(type = "string", example = "Unauthorized access"))),
        @ApiResponse(responseCode = "403", description = "Forbidden access", 
                    content = @Content(schema = @Schema(type = "string", example = "Forbidden access"))),
        @ApiResponse(responseCode = "404", description = "Maintenance task not found", 
                    content = @Content(schema = @Schema(type = "string", example = "Maintenance task not found"))),
        @ApiResponse(responseCode = "500", description = "Internal server error", 
                    content = @Content(schema = @Schema(type = "string", example = "Internal server error")))
    })
    public ResponseEntity<MaintenanceTaskDTO> update(
            @Parameter(description = "Maintenance task ID", required = true) @PathVariable("id") Long id,
            @RequestBody MaintenanceTaskDTO dto) {
        return maintenanceService.updateTask(id, dto)
            .map(ResponseEntity::ok)
            .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a maintenance task", description = "Delete a maintenance task by ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "204", description = "Maintenance task deleted successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid ID supplied", 
                    content = @Content(schema = @Schema(type = "string", example = "Invalid ID supplied"))),
        @ApiResponse(responseCode = "401", description = "Unauthorized access", 
                    content = @Content(schema = @Schema(type = "string", example = "Unauthorized access"))),
        @ApiResponse(responseCode = "403", description = "Forbidden access", 
                    content = @Content(schema = @Schema(type = "string", example = "Forbidden access"))),
        @ApiResponse(responseCode = "404", description = "Maintenance task not found", 
                    content = @Content(schema = @Schema(type = "string", example = "Maintenance task not found"))),
        @ApiResponse(responseCode = "500", description = "Internal server error", 
                    content = @Content(schema = @Schema(type = "string", example = "Internal server error")))
    })
    public ResponseEntity<Void> delete(@PathVariable("id") Long id) {
        try {
            boolean deleted = maintenanceService.deleteTask(id);
            return deleted 
                ? ResponseEntity.noContent().build()
                : ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
}
