package com.example.propertymanager.controller;

import com.example.propertymanager.dto.PropertyDTO;
import com.example.propertymanager.service.PropertyService;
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
@RequestMapping("/api/properties")
@Tag(name = "Properties", description = "Property management API")
public class PropertyController {
    private final PropertyService propertyService;

    public PropertyController(PropertyService propertyService) {
        this.propertyService = propertyService;
    }

    @GetMapping
    @Operation(summary = "Get all properties", description = "Retrieve a list of all properties")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Successfully retrieved properties"),
        @ApiResponse(responseCode = "401", description = "Unauthorized access", 
                    content = @Content(schema = @Schema(type = "string", example = "Unauthorized access"))),
        @ApiResponse(responseCode = "403", description = "Forbidden access", 
                    content = @Content(schema = @Schema(type = "string", example = "Forbidden access"))),
        @ApiResponse(responseCode = "500", description = "Internal server error", 
                    content = @Content(schema = @Schema(type = "string", example = "Internal server error")))
    })
    public List<PropertyDTO> list() {
        return propertyService.getAllProperties();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get property by ID", description = "Retrieve a specific property by ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Property found and returned"),
        @ApiResponse(responseCode = "400", description = "Invalid ID supplied", 
                    content = @Content(schema = @Schema(type = "string", example = "Invalid ID supplied"))),
        @ApiResponse(responseCode = "401", description = "Unauthorized access", 
                    content = @Content(schema = @Schema(type = "string", example = "Unauthorized access"))),
        @ApiResponse(responseCode = "403", description = "Forbidden access", 
                    content = @Content(schema = @Schema(type = "string", example = "Forbidden access"))),
        @ApiResponse(responseCode = "404", description = "Property not found", 
                    content = @Content(schema = @Schema(type = "string", example = "Property not found"))),
        @ApiResponse(responseCode = "500", description = "Internal server error", 
                    content = @Content(schema = @Schema(type = "string", example = "Internal server error")))
    })
    public ResponseEntity<PropertyDTO> get(@PathVariable("id") Long id) {
        return propertyService.getProperty(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    @Operation(summary = "Create a new property", description = "Create a new property record")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Property created successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid input data", 
                    content = @Content(schema = @Schema(type = "string", example = "Invalid input data"))),
        @ApiResponse(responseCode = "401", description = "Unauthorized access", 
                    content = @Content(schema = @Schema(type = "string", example = "Unauthorized access"))),
        @ApiResponse(responseCode = "403", description = "Forbidden access", 
                    content = @Content(schema = @Schema(type = "string", example = "Forbidden access"))),
        @ApiResponse(responseCode = "500", description = "Internal server error", 
                    content = @Content(schema = @Schema(type = "string", example = "Internal server error")))
    })
    public ResponseEntity<PropertyDTO> create(@RequestBody PropertyDTO propertyDTO) {
        try {
            PropertyDTO created = propertyService.createProperty(propertyDTO);
            return ResponseEntity.ok(created);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update a property", description = "Update an existing property by ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Property updated successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid input data", 
                    content = @Content(schema = @Schema(type = "string", example = "Invalid input data"))),
        @ApiResponse(responseCode = "401", description = "Unauthorized access", 
                    content = @Content(schema = @Schema(type = "string", example = "Unauthorized access"))),
        @ApiResponse(responseCode = "403", description = "Forbidden access", 
                    content = @Content(schema = @Schema(type = "string", example = "Forbidden access"))),
        @ApiResponse(responseCode = "404", description = "Property not found", 
                    content = @Content(schema = @Schema(type = "string", example = "Property not found"))),
        @ApiResponse(responseCode = "500", description = "Internal server error", 
                    content = @Content(schema = @Schema(type = "string", example = "Internal server error")))
    })
    public ResponseEntity<PropertyDTO> update(@PathVariable("id") Long id, @RequestBody PropertyDTO propertyDTO) {
        return propertyService.updateProperty(id, propertyDTO)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a property", description = "Delete a property by ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "204", description = "Property deleted successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid ID supplied", 
                    content = @Content(schema = @Schema(type = "string", example = "Invalid ID supplied"))),
        @ApiResponse(responseCode = "401", description = "Unauthorized access", 
                    content = @Content(schema = @Schema(type = "string", example = "Unauthorized access"))),
        @ApiResponse(responseCode = "403", description = "Forbidden access", 
                    content = @Content(schema = @Schema(type = "string", example = "Forbidden access"))),
        @ApiResponse(responseCode = "404", description = "Property not found", 
                    content = @Content(schema = @Schema(type = "string", example = "Property not found"))),
        @ApiResponse(responseCode = "500", description = "Internal server error", 
                    content = @Content(schema = @Schema(type = "string", example = "Internal server error")))
    })
    public ResponseEntity<Void> delete(@PathVariable("id") Long id) {
        try {
            boolean deleted = propertyService.deleteProperty(id);
            return deleted 
                ? ResponseEntity.noContent().build()
                : ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
}
