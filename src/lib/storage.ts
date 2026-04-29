// Simple localStorage-based auth system

const USERS_KEY = "habit_users";
const SESSION_KEY = "habit_session";

/* ---------------- USERS ---------------- */

export function getUsers() {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

export function addUser(user: { email: string; password: string }) {
  const users = getUsers();

  const exists = users.find((u: any) => u.email === user.email);
  if (exists) throw new Error("User already exists");

  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return user;
}

export function findUserByEmail(email: string) {
  const users = getUsers();
  return users.find((u: any) => u.email === email);
}

/* ---------------- SESSION ---------------- */

export function setSession(email: string) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email }));

  document.cookie = `session=${email}; path=/`;
}

export function getSession() {
  if (typeof window === "undefined") return null;
  return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
  document.cookie = "session=; Max-Age=0; path=/";
}