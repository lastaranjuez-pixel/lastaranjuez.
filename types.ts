export interface Exercise {
  name: string;
  description: string;
  reps: string;
  benefits: string;
  difficulty: 'Principiante' | 'Intermedio' | 'Avanzado';
}

export interface WorkoutPlan {
  title: string;
  description: string;
  exercises: Exercise[];
}

export enum DifficultyLevel {
  BEGINNER = 'Principiante',
  INTERMEDIATE = 'Intermedio',
  ADVANCED = 'Avanzado'
}
