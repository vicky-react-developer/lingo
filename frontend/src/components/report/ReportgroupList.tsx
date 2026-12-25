import { BookOpen, ChevronRight, CalendarDays } from "lucide-react";
import { useNavigate } from "react-router";

import Header from "../../layouts/Header";
import DataState from "../../components/DataState";

import type { ReportGroup } from "../../types/report";

interface Props {
    title: string;
    description: string;
    groups: ReportGroup[];
    loading: boolean;
    reportType: "all-tasks" | "functional-tasks";
}

function formatDate(date: string) {
    return new Date(date).toLocaleString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    });
}

function ReportGroupList({
    title,
    description,
    groups,
    loading,
    reportType,
}: Props) {
    const navigate = useNavigate();

    const onSelectGroup = (group: ReportGroup) => {
        if (reportType === "all-tasks") {
            navigate(
                `/reports/all-tasks/${group.partId}/${group.taskTypeId}`
            );
        } else {
            navigate(`/reports/functional-tasks/${group.taskId}`);
        }
    };

    return (
        <div>
            <Header
                primaryTitle={title}
                secondaryTitle={description}
            />

            <div className="mx-auto min-h-screen bg-[#f7f9fc] p-5">
                <div className="flex flex-col gap-3.5">
                    {groups.length > 0 ? (
                        groups.map((group) => (
                            <div
                                key={
                                    reportType === "all-tasks"
                                        ? `${group.partId}-${group.taskTypeId}`
                                        : group.taskId
                                }
                                className="flex cursor-pointer items-center rounded-2xl bg-white p-4 shadow-[0_6px_16px_rgba(0,0,0,0.06)] transition-transform duration-200 ease-out active:scale-[0.97]"
                                onClick={() => onSelectGroup(group)}
                            >
                                <div className="mr-3.5 flex items-center justify-center rounded-xl bg-[#00CCFF] p-2.5 text-white">
                                    <BookOpen size={20} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="mb-1 text-sm font-semibold text-[#343a40]">
                                        {group.partTask}
                                    </p>

                                    <div className="flex items-center gap-1.5 text-xs text-[#6c757d]">
                                        <CalendarDays size={13} />
                                        <span>
                                            Last attempted:{" "}
                                            {formatDate(group.createdAt)}
                                        </span>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    className="ml-3 flex shrink-0 items-center gap-1 rounded-lg bg-[#eef7ff] px-3 py-2 text-sm font-medium text-[#0d6efd]"
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        onSelectGroup(group);
                                    }}
                                >
                                    View
                                    <ChevronRight size={17} />
                                </button>
                            </div>
                        ))
                    ) : (
                        <DataState loading={loading} />
                    )}
                </div>
            </div>
        </div>
    );
}

export default ReportGroupList;