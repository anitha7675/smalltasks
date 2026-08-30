package com.example.taskmanager.web;

import com.example.taskmanager.dto.TaskDto;
import com.example.taskmanager.entity.TaskPriority;
import com.example.taskmanager.entity.TaskStatus;
import com.example.taskmanager.exception.BadRequestException;
import com.example.taskmanager.exception.ResourceNotFoundException;
import com.example.taskmanager.service.TaskService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Instant;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(TaskController.class)
class TaskControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private TaskService taskService;

    private TaskDto sampleTask() {
        return new TaskDto(1L, "Task 1", "desc", TaskStatus.TODO, TaskPriority.MEDIUM,
                null, 10L, "Project X", Instant.now(), Instant.now());
    }

    @Test
    void listReturnsPage() throws Exception {
        when(taskService.list(any(), any(), any(), any(), any()))
                .thenReturn(new PageImpl<>(List.of(sampleTask()), PageRequest.of(0, 20), 1));

        mockMvc.perform(get("/api/tasks"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[0].id").value(1))
                .andExpect(jsonPath("$.content[0].projectId").value(10))
                .andExpect(jsonPath("$.totalElements").value(1))
                .andExpect(jsonPath("$.number").value(0));
    }

    @Test
    void getReturnsTask() throws Exception {
        when(taskService.get(1L)).thenReturn(sampleTask());

        mockMvc.perform(get("/api/tasks/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Task 1"))
                .andExpect(jsonPath("$.projectName").value("Project X"));
    }

    @Test
    void getMissingReturns404() throws Exception {
        when(taskService.get(99L)).thenThrow(ResourceNotFoundException.of("Task", 99L));

        mockMvc.perform(get("/api/tasks/99"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.error").value("Not Found"))
                .andExpect(jsonPath("$.path").value("/api/tasks/99"));
    }

    @Test
    void createValidationFailsReturns400() throws Exception {
        String body = "{\"description\":\"no title\"}";

        mockMvc.perform(post("/api/tasks")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.fieldErrors").isArray());
    }

    @Test
    void createWithInvalidProjectReturns400() throws Exception {
        when(taskService.create(any())).thenThrow(new BadRequestException("Invalid projectId: 999"));
        String body = "{\"title\":\"Task\",\"projectId\":999}";

        mockMvc.perform(post("/api/tasks")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Invalid projectId: 999"));
    }

    @Test
    void createSucceedsReturns201() throws Exception {
        when(taskService.create(any())).thenReturn(sampleTask());
        String body = "{\"title\":\"Task 1\",\"projectId\":10}";

        mockMvc.perform(post("/api/tasks")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1));
    }

    @Test
    void patchStatusSucceeds() throws Exception {
        TaskDto done = new TaskDto(1L, "Task 1", "desc", TaskStatus.DONE, TaskPriority.MEDIUM,
                null, 10L, "Project X", Instant.now(), Instant.now());
        when(taskService.updateStatus(eq(1L), any())).thenReturn(done);
        String body = "{\"status\":\"DONE\"}";

        mockMvc.perform(patch("/api/tasks/1/status")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("DONE"));
    }
}
