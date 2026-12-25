import { useParams, Link } from "react-router";
import { ChevronLeft } from "lucide-react";
import Header from "../layouts/Header";
import DataState from "../components/DataState";
import ReportAttemptHistory from "../components/report/ReportAttemptHistory";
import {
    useFetchAllTasksReportDetailsQuery,
    useFetchFunctionalTasksReportDetailsQuery,
} from "../state/api/report.api";


function AllTasksDetails({ partId, taskTypeId }: {
    partId: number;
    taskTypeId: number;
}) {
    const { data, isLoading } = useFetchAllTasksReportDetailsQuery({
        partId,
        taskTypeId,
    });

    if (isLoading || !data?.data?.length) {
        return <DataState loading={isLoading} />;
    }

    return (
        <div className="space-y-4">
            {data.data.map((exercise, index) => (
                <div
                    key={exercise.id}
                    className="rounded-2xl bg-white p-4 shadow-[0_6px_16px_rgba(0,0,0,0.06)]"
                >
                    <p className="mb-3 text-sm font-semibold text-[#343a40]">
                        Question {index + 1}
                    </p>

                    {exercise.promptText && (
                        <div className="mb-3 rounded-xl border border-[#dee2e6] p-3">
                            <p className="mb-1 text-xs font-semibold text-[#6c757d]">
                                Question
                            </p>
                            <p className="text-sm text-[#343a40]">
                                {exercise.promptText}
                            </p>
                        </div>
                    )}

                    <div className="mb-2">
                        <p className="mb-1 text-xs font-semibold text-[#6c757d]">
                            Correct Answer
                        </p>
                        <p className="rounded-lg bg-[#f7f9fc] p-3 text-sm text-[#343a40]">
                            {exercise.answerText || "-"}
                        </p>
                    </div>

                    <ReportAttemptHistory attempts={exercise.Attempts} />
                </div>
            ))}
        </div>
    );
}

function FunctionalTasksDetails({ taskId }: { taskId: number }) {
    const { data, isLoading } =
        useFetchFunctionalTasksReportDetailsQuery(taskId);

    if (isLoading || !data?.data?.length) {
        return <DataState loading={isLoading} />;
    }

    return (
        <div className="space-y-4">
            {data.data.map((exercise, index) => (
                <div
                    key={exercise.id}
                    className="rounded-2xl bg-white p-4 shadow-[0_6px_16px_rgba(0,0,0,0.06)]"
                >
                    <p className="mb-3 text-sm font-semibold text-[#343a40]">
                        Question {index + 1}
                    </p>

                    {exercise.tamilSentence && (
                        <div className="mb-3 rounded-xl border border-[#dee2e6] p-3">
                            <p className="mb-1 text-xs font-semibold text-[#6c757d]">
                                Tamil Sentence
                            </p>
                            <p className="text-sm text-[#343a40]">
                                {exercise.tamilSentence}
                            </p>
                        </div>
                    )}

                    <div className="mb-2">
                        <p className="mb-1 text-xs font-semibold text-[#6c757d]">
                            English Sentence
                        </p>
                        <p className="rounded-lg bg-[#f7f9fc] p-3 text-sm text-[#343a40]">
                            {exercise.englishSentence}
                        </p>
                    </div>

                    <ReportAttemptHistory attempts={exercise.Attempts} />
                </div>
            ))}
        </div>
    );
}

function ReportDetails() {
    const { type, partId, taskTypeId, taskId } = useParams();

    const isAllTasks = type === "all-tasks";

    const title = isAllTasks
        ? "All Tasks Report Details"
        : "Functional Tasks Report Details";

    if (
        (isAllTasks && (!partId || !taskTypeId)) ||
        (!isAllTasks && (!taskId || type !== "functional-tasks"))
    ) {
        return <DataState loading={false} />;
    }

    return (
        <div>
            <Header
                primaryTitle={title}
                secondaryTitle="View your questions and previous attempts"
            />

            <div className="min-h-screen bg-[#f7f9fc] p-5">

                {isAllTasks ? (
                    <AllTasksDetails
                        partId={Number(partId)}
                        taskTypeId={Number(taskTypeId)}
                    />
                ) : (
                    <FunctionalTasksDetails
                        taskId={Number(taskId)}
                    />
                )}
            </div>
        </div>
    );
}

export default ReportDetails;