// Authentication utilities for StudyBoost
// Uses localStorage for simulated authentication

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isPremium: boolean;
}

const USERS_KEY = "studyboost_users";
const CURRENT_USER_KEY = "studyboost_current_user";
const PREMIUM_KEY = "studyboost_premium";

// Generate a simple unique ID
function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
}

// Get all registered users from localStorage
export function getUsers(): User[] {
  const usersJson = localStorage.getItem(USERS_KEY);
  return usersJson ? JSON.parse(usersJson) : [];
}

// Save users to localStorage
function saveUsers(users: User[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Get current logged-in user
export function getCurrentUser(): User | null {
  const userJson = localStorage.getItem(CURRENT_USER_KEY);
  return userJson ? JSON.parse(userJson) : null;
}

// Check if user is authenticated
export function isAuthenticated(): boolean {
  return getCurrentUser() !== null;
}

// Check if user has premium
export function isPremiumUser(): boolean {
  return localStorage.getItem(PREMIUM_KEY) === "true";
}

// Set premium status
export function setPremiumStatus(status: boolean): void {
  localStorage.setItem(PREMIUM_KEY, String(status));
}

// Register a new user
export function registerUser(email: string, password: string, name: string): { success: boolean; error?: string; user?: User } {
  const users = getUsers();
  
  // Check if email already exists
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, error: "Email già registrata" };
  }
  
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, error: "Formato email non valido" };
  }
  
  // Validate password length
  if (password.length < 6) {
    return { success: false, error: "La password deve avere almeno 6 caratteri" };
  }
  
  // Create new user
  const newUser: User = {
    id: generateId(),
    email: email.toLowerCase(),
    name: name || email.split("@")[0],
    createdAt: new Date().toISOString(),
  };
  
  // Save user with password (in real app, password would be hashed)
  const userWithPassword = { ...newUser, password };
  users.push(userWithPassword as any);
  saveUsers(users);
  
  // Auto-login after registration
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
  
  return { success: true, user: newUser };
}

// Login user
export function loginUser(email: string, password: string): { success: boolean; error?: string; user?: User } {
  const users = getUsers() as (User & { password: string })[];
  
  const user = users.find(
    u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  
  if (!user) {
    return { success: false, error: "Email o password non corretti" };
  }
  
  // Remove password from user object before storing
  const { password: _, ...userWithoutPassword } = user;
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword));
  
  return { success: true, user: userWithoutPassword };
}

// Logout user
export function logoutUser(): void {
  localStorage.removeItem(CURRENT_USER_KEY);
}

// Get auth state
export function getAuthState(): AuthState {
  return {
    isAuthenticated: isAuthenticated(),
    user: getCurrentUser(),
    isPremium: isPremiumUser(),
  };
}
