const BACKEND = import.meta.env.VITE_BACKEND_URL || "http://localhost:8000";

export async function post(path, body, token) {
  const res = await fetch(BACKEND + path, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
    body: JSON.stringify(body),
  });
  return res.json();
}

export async function get(path, token) {
  const res = await fetch(BACKEND + path, {
    headers: {
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
  });
  if (res.headers.get("content-type")?.includes("application/json")) {
    return res.json();
  }
  const blob = await res.blob();
  return blob;
}

export async function put(path, body, token) {
  const res = await fetch(BACKEND + path, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
    body: JSON.stringify(body),
  });
  return res.json();
}

export async function del(path, token) {
  const res = await fetch(BACKEND + path, {
    method: "DELETE",
    headers: {
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
  });
  return res.json();
}
