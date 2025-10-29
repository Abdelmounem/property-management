package com.example.propertymanager.controller;

import com.example.propertymanager.dto.TenantDTO;
import com.example.propertymanager.service.TenantService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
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
@RequestMapping("/api/tenants")
@Tag(name = "Tenants", description = "Tenant management API")
public class TenantController {
    private static final Logger logger = LoggerFactory.getLogger(TenantController.class);
    private final TenantService tenantService;

    public TenantController(TenantService tenantService) {
        this.tenantService = tenantService;
    }

    @GetMapping
    @Operation(summary = "Get all tenants", description = "Retrieve a list of all tenants")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Successfully retrieved tenants"),
        @ApiResponse(responseCode = "401", description = "Unauthorized access", 
                    content = @Content(schema = @Schema(type = "string", example = "Unauthorized access"))),
        @ApiResponse(responseCode = "403", description = "Forbidden access", 
                    content = @Content(schema = @Schema(type = "string", example = "Forbidden access"))),
        @ApiResponse(responseCode = "500", description = "Internal server error", 
                    content = @Content(schema = @Schema(type = "string", example = "Internal server error")))
    })
    public List<TenantDTO> list() {
        return tenantService.getAllTenants();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get tenant by ID", description = "Retrieve a specific tenant by ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Tenant found and returned"),
        @ApiResponse(responseCode = "400", description = "Invalid ID supplied", 
                    content = @Content(schema = @Schema(type = "string", example = "Invalid ID supplied"))),
        @ApiResponse(responseCode = "401", description = "Unauthorized access", 
                    content = @Content(schema = @Schema(type = "string", example = "Unauthorized access"))),
        @ApiResponse(responseCode = "403", description = "Forbidden access", 
                    content = @Content(schema = @Schema(type = "string", example = "Forbidden access"))),
        @ApiResponse(responseCode = "404", description = "Tenant not found", 
                    content = @Content(schema = @Schema(type = "string", example = "Tenant not found"))),
        @ApiResponse(responseCode = "500", description = "Internal server error", 
                    content = @Content(schema = @Schema(type = "string", example = "Internal server error")))
    })
    public ResponseEntity<TenantDTO> get(@PathVariable("id") Long id) {
        return tenantService.getTenant(id)
            .map(ResponseEntity::ok)
            .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping("/test")
    @Operation(summary = "Test endpoint", description = "Test endpoint for debugging raw request body")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Test successful"),
        @ApiResponse(responseCode = "400", description = "Bad request", 
                    content = @Content(schema = @Schema(type = "string", example = "Bad request"))),
        @ApiResponse(responseCode = "401", description = "Unauthorized access", 
                    content = @Content(schema = @Schema(type = "string", example = "Unauthorized access"))),
        @ApiResponse(responseCode = "403", description = "Forbidden access", 
                    content = @Content(schema = @Schema(type = "string", example = "Forbidden access"))),
        @ApiResponse(responseCode = "500", description = "Internal server error", 
                    content = @Content(schema = @Schema(type = "string", example = "Internal server error")))
    })
    public ResponseEntity<String> test(@RequestBody String rawBody) {
        try {
            logger.info("Raw body received: {}", rawBody);
            return ResponseEntity.ok("Received: " + rawBody);
        } catch (Exception e) {
            logger.error("Test endpoint error: {}", e.getMessage(), e);
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @PostMapping
    @Operation(summary = "Create a new tenant", description = "Create a new tenant record")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Tenant created successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid input data", 
                    content = @Content(schema = @Schema(type = "string", example = "Invalid input data"))),
        @ApiResponse(responseCode = "401", description = "Unauthorized access", 
                    content = @Content(schema = @Schema(type = "string", example = "Unauthorized access"))),
        @ApiResponse(responseCode = "403", description = "Forbidden access", 
                    content = @Content(schema = @Schema(type = "string", example = "Forbidden access"))),
        @ApiResponse(responseCode = "500", description = "Internal server error", 
                    content = @Content(schema = @Schema(type = "string", example = "Internal server error")))
    })
    public ResponseEntity<TenantDTO> create(@RequestBody TenantDTO dto) {
        try {
            logger.info("=== STARTING TENANT CREATION ===");
            logger.info("Received DTO object: {}", dto);
            
            if (dto == null) {
                logger.error("DTO is null!");
                return ResponseEntity.badRequest().build();
            }
            
            logger.info("DTO Name: '{}' (null? {})", dto.getName(), dto.getName() == null);
            logger.info("DTO Email: '{}' (null? {})", dto.getEmail(), dto.getEmail() == null);
            logger.info("DTO Phone: '{}' (null? {})", dto.getPhone(), dto.getPhone() == null);
            logger.info("DTO PropertyId: {} (null? {})", dto.getPropertyId(), dto.getPropertyId() == null);
            
            var result = tenantService.createTenant(dto);
            
            if (result.isPresent()) {
                logger.info("Tenant created successfully: {}", result.get());
                return ResponseEntity.ok(result.get());
            } else {
                logger.error("Service returned empty Optional");
                return ResponseEntity.badRequest().build();
            }
            
        } catch (Exception e) {
            logger.error("Exception in create method: {} - {}", e.getClass().getSimpleName(), e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update a tenant", description = "Update an existing tenant by ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Tenant updated successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid input data", 
                    content = @Content(schema = @Schema(type = "string", example = "Invalid input data"))),
        @ApiResponse(responseCode = "401", description = "Unauthorized access", 
                    content = @Content(schema = @Schema(type = "string", example = "Unauthorized access"))),
        @ApiResponse(responseCode = "403", description = "Forbidden access", 
                    content = @Content(schema = @Schema(type = "string", example = "Forbidden access"))),
        @ApiResponse(responseCode = "404", description = "Tenant not found", 
                    content = @Content(schema = @Schema(type = "string", example = "Tenant not found"))),
        @ApiResponse(responseCode = "500", description = "Internal server error", 
                    content = @Content(schema = @Schema(type = "string", example = "Internal server error")))
    })
    public ResponseEntity<TenantDTO> update(
            @Parameter(description = "Tenant ID", required = true) @PathVariable("id") Long id,
            @RequestBody TenantDTO dto) {
        return tenantService.updateTenant(id, dto)
            .map(ResponseEntity::ok)
            .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a tenant", description = "Delete a tenant by ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "204", description = "Tenant deleted successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid ID supplied", 
                    content = @Content(schema = @Schema(type = "string", example = "Invalid ID supplied"))),
        @ApiResponse(responseCode = "401", description = "Unauthorized access", 
                    content = @Content(schema = @Schema(type = "string", example = "Unauthorized access"))),
        @ApiResponse(responseCode = "403", description = "Forbidden access", 
                    content = @Content(schema = @Schema(type = "string", example = "Forbidden access"))),
        @ApiResponse(responseCode = "404", description = "Tenant not found", 
                    content = @Content(schema = @Schema(type = "string", example = "Tenant not found"))),
        @ApiResponse(responseCode = "500", description = "Internal server error", 
                    content = @Content(schema = @Schema(type = "string", example = "Internal server error")))
    })
    public ResponseEntity<Void> delete(@PathVariable("id") Long id) {
        try {
            boolean deleted = tenantService.deleteTenant(id);
            return deleted 
                ? ResponseEntity.noContent().build()
                : ResponseEntity.notFound().build();
        } catch (Exception e) {
            logger.error("Error deleting tenant with id {}: {}", id, e.getMessage());
            return ResponseEntity.badRequest().build();
        }
    }
}
