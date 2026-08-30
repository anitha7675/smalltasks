package com.example.taskmanager.dto;

import com.example.taskmanager.entity.ProjectStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record UpdateProjectRequest(
        @NotBlank(message = "name is required")
        @Size(max = 255, message = "name must be at most 255 characters")
        String name,

        @Size(max = 5000, message = "description must be at most 5000 characters")
        String description,

        @NotNull(message = "status is required")
        ProjectStatus status
) {
}
