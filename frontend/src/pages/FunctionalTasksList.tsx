
import { useLocation, useNavigate } from "react-router";
import Header from "../layouts/Header";
import DataState from "../components/DataState";
import { useFetchTasksQuery } from "../state/api/functionalTask.api";
import TaskCard from "../components/tasks/Taskcard";

export default function FunctionalTasksList() {
    const location = useLocation();
    const navigate = useNavigate();
    const { taskCategory } = location.state || {};

    const { data, isLoading: loading } = useFetchTasksQuery(taskCategory);
    const tasks = data?.data || [];

    return (
        <div className="min-h-screen bg-[#f6f8fb]">
            <Header
                primaryTitle={
                    taskCategory === "Task"
                        ? "Functional Words - Task"
                        : taskCategory === "Practice"
                            ? "Functional Words - Practice"
                            : ""
                }
            />

            <div className="flex flex-col gap-4 p-5 mt-3">
                {tasks.length > 0 ? (
                    tasks.map((task) => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onSelect={() =>
                                navigate(`/functional-task/${task.id}`, {
                                    state: {
                                        taskType: task.type,
                                        taskTitle: task.title
                                    }
                                })
                            }
                        />
                    ))
                ) : (
                    <DataState loading={loading} />
                )}
            </div>
        </div>
    );
}
