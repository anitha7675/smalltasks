package com.example.taskmanager.dto;

import com.example.taskmanager.entity.ProjectStatus;

import java.time.Instant;

public record ProjectDto(
        Long id,
        String name,
        String description,
        ProjectStatus status,
        long taskCount,
        Instant createdAt,
        Instant updatedAt
) {
}
