package com.example.taskmanager.mapper;

import com.example.taskmanager.dto.ProjectDto;
import com.example.taskmanager.entity.Project;
import org.springframework.stereotype.Component;

@Component
public class ProjectMapper {

    public ProjectDto toDto(Project project, long taskCount) {
        return new ProjectDto(
                project.getId(),
                project.getName(),
                project.getDescription(),
                project.getStatus(),
                taskCount,
                project.getCreatedAt(),
                project.getUpdatedAt()
        );
    }
}
