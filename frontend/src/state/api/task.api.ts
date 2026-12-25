import type { DataResponse } from '../../types/common';
import { API } from './config/apiConfig';
import { api } from './api';
import type {
    TaskPart,
    FetchAllTaskExercisesParams,
    AllTaskExercise,
    SubmitAllTaskExercisePayload
} from '../../types/task';
import type { Attempt } from '../../types/functionalTask';

export const taskApi = api.injectEndpoints({
    endpoints: (builder) => ({
        fetchAllTasks: builder.query<DataResponse<TaskPart[]>, void>({
            query: () => ({
                baseURL: API.base,
                url: 'tasks/get-tasks',
                method: 'GET',
            }),
            providesTags: ["AllTasks"]
        }),
        fetchAllTaskExercises: builder.query<
            { success: boolean; data: AllTaskExercise[] },
            FetchAllTaskExercisesParams
        >({
            query: ({ partId, taskTypeId }) => ({
                baseURL: API.base,
                url: `tasks/${partId}/${taskTypeId}/exercises`,
                method: "GET"
            }),
            providesTags: ["AllTaskExercises"]
        }),

        submitAllTaskExercise: builder.mutation<
            DataResponse<Attempt>,
            SubmitAllTaskExercisePayload
        >({
            query: (body) => ({
                baseURL: API.base,
                url: "tasks/submit-exercise",
                method: "POST",
                data: body
            }),
            invalidatesTags: ["AllTaskExercises", "AllTasks"]
        })
    })
});

export const {
    useFetchAllTasksQuery,
    useFetchAllTaskExercisesQuery,
    useSubmitAllTaskExerciseMutation
} = taskApi;