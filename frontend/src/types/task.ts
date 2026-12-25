import type { Attempt } from "./functionalTask";

export interface TaskType {
    id: number;
    title: string;
    slug: string;
    completed: number;
    correct: number;
    totalQuestions: number;
}

export interface TaskPart {
    id: number;
    title: string;
    sortOrder: number;
    isEnabled: boolean;
    taskTypes: TaskType[];
}

export interface AllTaskExercise {
    id: number;
    partId: number;
    taskTypeId: number;
    promptText: string | null;
    answerText: string;
    sortOrder: number;
    Attempts: Attempt[];
}

export interface FetchAllTaskExercisesParams {
    partId: number;
    taskTypeId: number;
}

export interface SubmitAllTaskExercisePayload {
    allTaskExerciseId: number;
    userAnswer: string;
}