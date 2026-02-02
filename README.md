# Task Tracker (Java OOP Full-Stack Demo)

A simple, production-style task tracker built with Java (Spring Boot) and a lightweight HTML/CSS/JS frontend. It demonstrates classic OOP modeling with a service layer, REST API, and a UI that updates tasks in real time.

## Features
- Create tasks with a title and description
- Update status (TODO, IN_PROGRESS, DONE)
- Delete tasks
- In-memory storage for quick local development

## Project Structure
- `src/main/java/com/example/tasktracker` — Spring Boot application and OOP domain/service classes
- `src/main/resources/static` — Frontend assets (HTML/CSS/JS)

## Run locally

```bash
./mvnw spring-boot:run
```

If you don't have the Maven wrapper, use:

```bash
mvn spring-boot:run
```

Then open http://localhost:8080.

## API Endpoints
- `GET /api/tasks` — list tasks
- `POST /api/tasks` — create task
- `PUT /api/tasks/{id}` — update task
- `DELETE /api/tasks/{id}` — delete task

## Example request

```bash
curl -X POST http://localhost:8080/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Ship release","description":"Coordinate launch"}'
```
