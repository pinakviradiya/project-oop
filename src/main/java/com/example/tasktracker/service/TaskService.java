package com.example.tasktracker.service;

import com.example.tasktracker.model.CreateTaskRequest;
import com.example.tasktracker.model.Task;
import com.example.tasktracker.model.TaskStatus;
import com.example.tasktracker.model.UpdateTaskRequest;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class TaskService {
    private final Map<Long, Task> tasks = new ConcurrentHashMap<>();
    private final AtomicLong idCounter = new AtomicLong(1);

    public List<Task> getAll() {
        List<Task> list = new ArrayList<>(tasks.values());
        list.sort(Comparator.comparing(Task::getCreatedAt).reversed());
        return list;
    }

    public Task create(CreateTaskRequest request) {
        long id = idCounter.getAndIncrement();
        Task task = new Task(id, request.getTitle(), request.getDescription(), TaskStatus.TODO, Instant.now());
        tasks.put(id, task);
        return task;
    }

    public Task update(long id, UpdateTaskRequest request) {
        Task task = requireTask(id);
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setStatus(request.getStatus());
        return task;
    }

    public void delete(long id) {
        requireTask(id);
        tasks.remove(id);
    }

    private Task requireTask(long id) {
        Task task = tasks.get(id);
        if (task == null) {
            throw new IllegalArgumentException("Task not found: " + id);
        }
        return task;
    }
}
