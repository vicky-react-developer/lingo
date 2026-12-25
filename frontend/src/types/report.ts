import type { DataResponse } from "./common";

export interface ReportGroup {
    partId?: number;
    taskTypeId?: number;
    taskId?: number;
    partTitle?: string;
    taskTypeTitle?: string;
    taskTypeSlug?: string;
    title?: string;
    taskType?: string;
    category?: string;
    partTask: string;
    createdAt: string;
}

export interface ReportAttempt {
    id: number;
    activityId: number;
    userAnswer: string;
    correctedAnswer: string | null;
    explanation: string | null;
    isCorrect: boolean;
    score?: number | null;
    createdAt: string;
}

export interface AllTaskReportExercise {
    id: number;
    partId: number;
    taskTypeId: number;
    promptText: string | null;
    answerText: string | null;
    sortOrder: number;
    Attempts: ReportAttempt[];
}

export interface FunctionalReportExercise {
    id: number;
    taskId: number;
    englishSentence: string;
    tamilSentence: string;
    Attempts: ReportAttempt[];
}

export type ReportGroupsResponse = DataResponse<ReportGroup[]>;

export interface ReportDetailsResponse<T> {
    success: boolean;
    group: ReportGroup;
    data: T[];
}