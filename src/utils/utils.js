export function checkCookies() {
  return fetch("/api/check-cookies", {
    method: "GET",
    credentials: "include",
  }).then((res) => res.json()).then((data) => data.cookies);
}

export function fetchData() {
  return fetch("/api/fetch-data", {
    method: "GET",
    credentials: "include",
  }).then((res) => res.json());
}

export async function fixTask(task) {
  return fetch("/api/fix-task", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-user-id": "USER_ID",
    },
    body: JSON.stringify({ task }),
    credentials: "include",
  }).then((res) => res.json()).then((data) => data.task);
}

export async function askTask(chat, input) {
  const res = await fetch("/api/task-asker", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-user-id": "USER_ID",
    },
    body: JSON.stringify({ chat, input }),
    credentials: "include",
  });

  const data = await res.json();

  return data.output;
}

export async function genTask(input) {
  const res = await fetch("/api/task-generator", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ input }),
    credentials: "include",
  });

  const data = await res.json();

  return data.tasks;
}

export function createTodo(task) {
  fetch("/api/create-todo", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ task }),
    credentials: "include",
  });
}

export function updateTodo(id) {
  fetch(`/api/update-todo/${id}`, {
    method: "PATCH",
    credentials: "include",
  });
}

export function deleteTodo(id) {
  fetch(`/api/delete-todo/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
}
