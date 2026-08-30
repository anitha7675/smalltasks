package com.example.taskmanager.repository;

import com.example.taskmanager.config.JpaAuditingConfig;
import com.example.taskmanager.entity.Project;
import com.example.taskmanager.entity.ProjectStatus;
import com.example.taskmanager.entity.Task;
import com.example.taskmanager.entity.TaskPriority;
import com.example.taskmanager.entity.TaskStatus;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.context.annotation.Import;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.test.context.ActiveProfiles;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@ActiveProfiles("test")
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@Import(JpaAuditingConfig.class)
class TaskRepositoryTest {

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private ProjectRepository projectRepository;

    private Project projectA;
    private Project projectB;

    @BeforeEach
    void setUp() {
        taskRepository.deleteAll();
        projectRepository.deleteAll();

        projectA = newProject("Alpha");
        projectB = newProject("Beta");
        projectRepository.save(projectA);
        projectRepository.save(projectB);

        taskRepository.save(newTask("Fix login bug", projectA, TaskStatus.TODO, TaskPriority.HIGH));
        taskRepository.save(newTask("Write login docs", projectA, TaskStatus.IN_PROGRESS, TaskPriority.MEDIUM));
        taskRepository.save(newTask("Deploy service", projectB, TaskStatus.DONE, TaskPriority.LOW));
    }

    @Test
    void filtersByProjectId() {
        List<Task> tasks = taskRepository.findByProjectIdOrderByCreatedAtAsc(projectA.getId());
        assertThat(tasks).hasSize(2);
        assertThat(taskRepository.countByProjectId(projectA.getId())).isEqualTo(2);
        assertThat(taskRepository.countByProjectId(projectB.getId())).isEqualTo(1);
    }

    @Test
    void filtersByStatusAndPriority() {
        Specification<Task> spec = Specification
                .where(TaskSpecifications.hasStatus(TaskStatus.TODO))
                .and(TaskSpecifications.hasPriority(TaskPriority.HIGH));
        Page<Task> page = taskRepository.findAll(spec, PageRequest.of(0, 10));
        assertThat(page.getTotalElements()).isEqualTo(1);
        assertThat(page.getContent().get(0).getTitle()).isEqualTo("Fix login bug");
    }

    @Test
    void searchesByTitleCaseInsensitive() {
        Specification<Task> spec = TaskSpecifications.titleContains("LOGIN");
        Page<Task> page = taskRepository.findAll(spec, PageRequest.of(0, 10));
        assertThat(page.getTotalElements()).isEqualTo(2);
    }

    @Test
    void combinesProjectAndSearchFilters() {
        Specification<Task> spec = Specification
                .where(TaskSpecifications.hasProjectId(projectA.getId()))
                .and(TaskSpecifications.titleContains("docs"));
        Page<Task> page = taskRepository.findAll(spec, PageRequest.of(0, 10));
        assertThat(page.getTotalElements()).isEqualTo(1);
        assertThat(page.getContent().get(0).getTitle()).isEqualTo("Write login docs");
    }

    private Project newProject(String name) {
        Project p = new Project();
        p.setName(name);
        p.setStatus(ProjectStatus.ACTIVE);
        return p;
    }

    private Task newTask(String title, Project project, TaskStatus status, TaskPriority priority) {
        Task t = new Task();
        t.setTitle(title);
        t.setProject(project);
        t.setStatus(status);
        t.setPriority(priority);
        return t;
    }
}
