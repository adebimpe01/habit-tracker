import { storage } from "./storage";

const USERS_KEY = "users";
const SESSION_KEY = "session";

// GET USERS
export function getUsers() {
  return storage.get(USERS_KEY) || [];
}

// ADD USER (THIS FIXES YOUR ERROR)
export function addUser(user: any) {
  const users = getUsers();
  users.push(user);
  storage.set(USERS_KEY, users);
}

// FIND USER
export function findUserByEmail(email: string) {
  const users = getUsers();
  return users.find((u: any) => u.email === email);
}

// SESSION
export function setSession(user: any) {
  storage.set(SESSION_KEY, user);
}

export function getSession() {
  return storage.get(SESSION_KEY);
}

export function clearSession() {
  storage.remove(SESSION_KEY);
}