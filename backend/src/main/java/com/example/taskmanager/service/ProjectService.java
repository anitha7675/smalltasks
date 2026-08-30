package com.example.taskmanager.service;

import com.example.taskmanager.dto.CreateProjectRequest;
import com.example.taskmanager.dto.ProjectDto;
import com.example.taskmanager.dto.TaskDto;
import com.example.taskmanager.dto.UpdateProjectRequest;
import com.example.taskmanager.entity.Project;
import com.example.taskmanager.entity.ProjectStatus;
import com.example.taskmanager.exception.BadRequestException;
import com.example.taskmanager.exception.ResourceNotFoundException;
import com.example.taskmanager.mapper.ProjectMapper;
import com.example.taskmanager.mapper.TaskMapper;
import com.example.taskmanager.repository.ProjectRepository;
import com.example.taskmanager.repository.TaskRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final TaskRepository taskRepository;
    private final ProjectMapper projectMapper;
    private final TaskMapper taskMapper;

    public ProjectService(ProjectRepository projectRepository,
                          TaskRepository taskRepository,
                          ProjectMapper projectMapper,
                          TaskMapper taskMapper) {
        this.projectRepository = projectRepository;
        this.taskRepository = taskRepository;
        this.projectMapper = projectMapper;
        this.taskMapper = taskMapper;
    }

    public Page<ProjectDto> list(ProjectStatus status, Pageable pageable) {
        Page<Project> page = (status == null)
                ? projectRepository.findAll(pageable)
                : projectRepository.findByStatus(status, pageable);
        return page.map(this::toDtoWithCount);
    }

    public ProjectDto get(Long id) {
        Project project = findEntity(id);
        return toDtoWithCount(project);
    }

    public List<TaskDto> getTasks(Long projectId) {
        if (!projectRepository.existsById(projectId)) {
            throw ResourceNotFoundException.of("Project", projectId);
        }
        return taskRepository.findByProjectIdOrderByCreatedAtAsc(projectId).stream()
                .map(taskMapper::toDto)
                .toList();
    }

    @Transactional
    public ProjectDto create(CreateProjectRequest request) {
        if (projectRepository.existsByNameIgnoreCase(request.name())) {
            throw new BadRequestException("A project with name '" + request.name() + "' already exists");
        }
        Project project = new Project();
        project.setName(request.name());
        project.setDescription(request.description());
        project.setStatus(request.status() != null ? request.status() : ProjectStatus.ACTIVE);
        Project saved = projectRepository.save(project);
        return projectMapper.toDto(saved, 0L);
    }

    @Transactional
    public ProjectDto update(Long id, UpdateProjectRequest request) {
        Project project = findEntity(id);
        projectRepository.findByNameIgnoreCase(request.name())
                .filter(existing -> !existing.getId().equals(id))
                .ifPresent(existing -> {
                    throw new BadRequestException("A project with name '" + request.name() + "' already exists");
                });
        project.setName(request.name());
        project.setDescription(request.description());
        project.setStatus(request.status());
        Project saved = projectRepository.save(project);
        return toDtoWithCount(saved);
    }

    @Transactional
    public void delete(Long id) {
        if (!projectRepository.existsById(id)) {
            throw ResourceNotFoundException.of("Project", id);
        }
        projectRepository.deleteById(id);
    }

    private Project findEntity(Long id) {
        return projectRepository.findById(id)
                .orElseThrow(() -> ResourceNotFoundException.of("Project", id));
    }

    private ProjectDto toDtoWithCount(Project project) {
        long count = taskRepository.countByProjectId(project.getId());
        return projectMapper.toDto(project, count);
    }
}
