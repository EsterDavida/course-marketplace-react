export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: 'student' | 'mentor' | 'admin';
  avatar?: string;
  bio?: string;
  skills?: string[];
}

export interface Course {
  id: number;
  title: string;
  description: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  duration: number;
  price: number;
  image: string;
  mentorId: number;
  rating: number;
  studentsCount: number;
  projectDescription: string;
  videoUrl: string;
  createdAt: string;
}

export interface Review {
  id: number;
  courseId: number;
  userId: number;
  rating: number;
  comment: string;
  contentQuality: number;
  projectRelevance: number;
  difficultyMatch: number;
  mentorFeedback: number;
  createdAt: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: 'student' | 'mentor';
}