"use server";

import { z } from "zod";
import { federatedLearningSimulation as genkitFederatedLearningSimulation } from '@/ai/flows/federated-learning-simulation';
import type { User } from './definitions';

// Mock user database
const users: User[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com' },
];

const signupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export async function signupUser(values: z.infer<typeof signupSchema>) {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if (users.find(u => u.email === values.email)) {
    return { success: false, message: 'User with this email already exists.' };
  }

  const newUser: User = {
    id: String(users.length + 1),
    name: values.name,
    email: values.email,
  };
  users.push(newUser);

  return { success: true, message: 'User created successfully' };
}

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function loginUser(values: z.infer<typeof loginSchema>) {
  await new Promise(resolve => setTimeout(resolve, 1000));

  const user = users.find(u => u.email === values.email);

  if (!user) {
    return { success: false, message: 'Invalid email or password.' };
  }
  
  // In a real app, you would compare a hashed password.
  // This is just a mock.
  
  return { 
    success: true, 
    user: { id: user.id, name: user.name, email: user.email }, 
    token: `mock-jwt-token-for-${user.id}` 
  };
}


export async function federatedLearningSimulation(enable: boolean) {
    try {
        const result = await genkitFederatedLearningSimulation({ enableSimulation: enable });
        return { success: true, message: result.message };
    } catch (error) {
        console.error("Federated learning simulation failed:", error);
        return { success: false, message: "An error occurred with the simulation." };
    }
}
