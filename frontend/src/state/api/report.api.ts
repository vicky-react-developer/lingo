import type {
    ReportGroupsResponse,
    ReportDetailsResponse,
    AllTaskReportExercise,
    FunctionalReportExercise
} from "../../types/report";
import { API } from './config/apiConfig';
import { api } from './api';

export const reportApi = api.injectEndpoints({
    endpoints: (builder) => ({
        fetchAllTasksReport: builder.query<ReportGroupsResponse, void>({
            query: () => ({
                baseURL: API.base,
                url: "/reports/all-tasks",
                method: "GET",
            }),
        }),

        fetchFunctionalTasksReport: builder.query<ReportGroupsResponse, void>({
            query: () => ({
                baseURL: API.base,
                url: "/reports/functional-tasks",
                method: "GET",
            }),
        }),

        fetchAllTasksReportDetails: builder.query<
            ReportDetailsResponse<AllTaskReportExercise>,
            { partId: number; taskTypeId: number }
        >({
            query: ({ partId, taskTypeId }) => ({
                baseURL: API.base,
                url: `/reports/all-tasks/${partId}/${taskTypeId}`,
                method: "GET",
            }),
        }),

        fetchFunctionalTasksReportDetails: builder.query<
            ReportDetailsResponse<FunctionalReportExercise>,
            number
        >({
            query: (taskId) => ({
                baseURL: API.base,
                url: `/reports/functional-tasks/${taskId}`,
                method: "GET",
            }),
        }),
    }),
});

export const {
    useFetchAllTasksReportQuery,
    useFetchFunctionalTasksReportQuery,
    useFetchAllTasksReportDetailsQuery,
    useFetchFunctionalTasksReportDetailsQuery,
} = reportApi;