const taskList = document.getElementById("task-list");
const form = document.getElementById("task-form");
const message = document.getElementById("message");
const refreshButton = document.getElementById("refresh");

const statusOptions = ["TODO", "IN_PROGRESS", "DONE"];

const showMessage = (text, type = "info") => {
  message.textContent = text;
  message.className = `message ${type}`;
};

const clearMessage = () => {
  message.textContent = "";
  message.className = "message";
};

const fetchTasks = async () => {
  clearMessage();
  const response = await fetch("/api/tasks");
  const tasks = await response.json();
  renderTasks(tasks);
};

const renderTasks = (tasks) => {
  taskList.innerHTML = "";

  if (!tasks.length) {
    taskList.innerHTML = "<p class='empty'>No tasks yet. Add your first one above!</p>";
    return;
  }

  tasks.forEach((task) => {
    const card = document.createElement("article");
    card.className = "task-card";

    const header = document.createElement("div");
    header.className = "task-card-header";

    const title = document.createElement("h3");
    title.textContent = task.title;

    const status = document.createElement("select");
    statusOptions.forEach((option) => {
      const opt = document.createElement("option");
      opt.value = option;
      opt.textContent = option.replace("_", " ");
      if (option === task.status) {
        opt.selected = true;
      }
      status.appendChild(opt);
    });

    status.addEventListener("change", async (event) => {
      await updateTask(task, event.target.value);
    });

    header.appendChild(title);
    header.appendChild(status);

    const body = document.createElement("p");
    body.textContent = task.description || "No description provided.";

    const footer = document.createElement("div");
    footer.className = "task-card-footer";

    const timestamp = document.createElement("span");
    timestamp.textContent = `Updated ${new Date(task.updatedAt).toLocaleString()}`;

    const remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.className = "link-button";
    remove.addEventListener("click", async () => {
      await deleteTask(task.id);
    });

    footer.appendChild(timestamp);
    footer.appendChild(remove);

    card.appendChild(header);
    card.appendChild(body);
    card.appendChild(footer);

    taskList.appendChild(card);
  });
};

const updateTask = async (task, status) => {
  const response = await fetch(`/api/tasks/${task.id}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: task.title,
        description: task.description,
        status,
      }),
    });

  if (!response.ok) {
    const error = await response.json();
    showMessage(error.error || "Failed to update task", "error");
    return;
  }

  await fetchTasks();
};

const deleteTask = async (id) => {
  const response = await fetch(`/api/tasks/${id}`,
    {
      method: "DELETE",
    });

  if (!response.ok) {
    const error = await response.json();
    showMessage(error.error || "Failed to delete task", "error");
    return;
  }

  showMessage("Task deleted", "success");
  await fetchTasks();
};

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();

  if (!title) {
    showMessage("Title is required.", "error");
    return;
  }

  const response = await fetch("/api/tasks",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });

  if (!response.ok) {
    const error = await response.json();
    showMessage(error.error || "Failed to create task", "error");
    return;
  }

  form.reset();
  showMessage("Task created", "success");
  await fetchTasks();
});

refreshButton.addEventListener("click", fetchTasks);

fetchTasks();
