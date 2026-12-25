import type { FetchDataParams } from '../../../types/table';
import type { PaginationResponse, MessageResponse } from '../../../types/common';
import type { User, AssignFacultyPayload } from '../../../types/users';
import { API } from '../config/apiConfig';
import { api } from '../api';

export const studentsApi = api.injectEndpoints({
    endpoints: (builder) => ({
        fetchStudents: builder.query<PaginationResponse<User>, FetchDataParams>({
            query: (params) => ({
                baseURL: API.admin,
                url: "students",
                method: "GET",
                params: params
            }),
            providesTags: ["Students"]
        }),
        assignFaculty: builder.mutation<MessageResponse, AssignFacultyPayload>({
            query: ({ studentId, payload }) => ({
                baseURL: API.admin,
                url: `students/${studentId}/assign-faculty`,
                method: "PUT",
                data: payload
            }),
            invalidatesTags: [
                "Students",
            ]
        }),
        getStudentTaskAccess: builder.query({
            query: (studentId: number) => ({
                baseURL: API.admin,
                url: `/students/${studentId}/task-access`,
                method: "GET",
            }),
            providesTags: (_result, _error, studentId) => [
                { type: "StudentTaskAccess", id: studentId },
            ],
        }),

        updateStudentTaskAccess: builder.mutation({
            query: ({
                studentId,
                enabledPartIds,
            }: {
                studentId: number;
                enabledPartIds: number[];
            }) => ({
                baseURL: API.admin,
                url: `/students/${studentId}/task-access`,
                method: "PUT",
                data: { enabledPartIds },
            }),
            invalidatesTags: (_result, _error, { studentId }) => [
                { type: "StudentTaskAccess", id: studentId },
            ],
        }),
    })
});

export const {
    useFetchStudentsQuery,
    useAssignFacultyMutation,
    useGetStudentTaskAccessQuery,
    useUpdateStudentTaskAccessMutation
} = studentsApi;