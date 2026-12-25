// src/pages/reports/Reports.tsx

import { BookOpen, Mic, MessageSquareText, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";

const reportItems = [
    {
        title: "All Tasks",
        description: "Review your attempted exercises, answers and performance.",
        icon: BookOpen,
        path: "/reports",
        available: true,
    },
    {
        title: "Speaking Practice",
        description: "Review your speaking practice and performance.",
        icon: Mic,
        path: "",
        available: false,
    },
    {
        title: "Real-Life Speaking",
        description: "Review your real-life conversation practice.",
        icon: MessageSquareText,
        path: "",
        available: false,
    },
];

export default function ReportsCategory() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#f7f8fc]">
            <div className="mx-auto max-w-6xl p-5 md:p-8">
                <div className="mb-7">
                    <h1 className="text-2xl font-bold text-stone-900">
                        Reports
                    </h1>
                    <p className="mt-1 text-sm text-stone-500">
                        Track your learning activity and review your performance.
                    </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    {reportItems.map(item => {
                        const Icon = item.icon;

                        return (
                            <button
                                key={item.title}
                                type="button"
                                disabled={!item.available}
                                onClick={() => navigate(item.path)}
                                className="group flex w-full items-center gap-4 rounded-2xl border border-stone-200 bg-white p-5 text-left transition hover:border-blue-200 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                    <Icon size={23} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h2 className="font-semibold text-stone-900">
                                            {item.title}
                                        </h2>

                                        {!item.available && (
                                            <span className="rounded-full bg-stone-100 px-2 py-1 text-[10px] font-medium text-stone-500">
                                                Coming soon
                                            </span>
                                        )}
                                    </div>

                                    <p className="mt-1 text-sm text-stone-500">
                                        {item.description}
                                    </p>
                                </div>

                                {item.available && (
                                    <ChevronRight
                                        size={20}
                                        className="shrink-0 text-stone-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}