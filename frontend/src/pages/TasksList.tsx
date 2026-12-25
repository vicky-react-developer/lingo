
import { useNavigate } from "react-router";
import { LockKeyhole } from "lucide-react";

import Header from "../layouts/Header";
import DataState from "../components/DataState";
import TaskCard from "../components/tasks/Taskcard";
import { useFetchAllTasksQuery } from "../state/api/task.api";

export default function TaskList() {
    const navigate = useNavigate();

    const { data, isLoading: loading } = useFetchAllTasksQuery();
    const parts = data?.data || [];

    return (
        <div className="min-h-screen bg-[#f6f8fb]">
            <Header primaryTitle="All Tasks" />

            <div className="flex flex-col gap-7 p-5 mt-3">
                {parts.length > 0 ? (
                    parts.map((part) => (
                        <div
                            key={part.id}
                            className={`relative ${
                                !part.isEnabled ? "opacity-60" : ""
                            }`}
                        >
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="text-lg font-bold text-[#202b3c]">
                                    {part.title}
                                </h4>

                                {part.isEnabled ? (
                                    <span className="text-xs font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">
                                        Enabled
                                    </span>
                                ) : (
                                    <span className="flex items-center gap-1.5 text-xs font-medium text-gray-500 bg-gray-200 px-3 py-1 rounded-full">
                                        <LockKeyhole size={13} />
                                        Disabled
                                    </span>
                                )}
                            </div>

                            <div className="flex flex-col gap-4">
                                {part.taskTypes.map((taskType) => (
                                    <div
                                        key={taskType.id}
                                        className={
                                            !part.isEnabled
                                                ? "pointer-events-none grayscale"
                                                : ""
                                        }
                                    >
                                        <TaskCard
                                            task={taskType}
                                            onSelect={() => {
                                                if (!part.isEnabled) return;

                                                navigate(
                                                    `/tasks/${part.id}/${taskType.id}`,
                                                    {
                                                        state: {
                                                            partId: part.id,
                                                            partTitle: part.title,
                                                            taskTypeId: taskType.id,
                                                            taskTypeTitle: taskType.title,
                                                            taskTypeSlug: taskType.slug
                                                        }
                                                    }
                                                );
                                            }}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))
                ) : (
                    <DataState loading={loading} />
                )}
            </div>
        </div>
    );
}
