import { BookOpen, Languages, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";

import Header from "../layouts/Header";

const reportCategories = [
    {
        title: "All Tasks",
        description: "Tamil to English, Question & Answer, Rearranging and Recall.",
        path: "/reports/all-tasks",
        icon: BookOpen,
        color: "bg-[#00CCFF]",
    },
    {
        title: "Functional Tasks",
        description: "Fill in the Blanks and other functional exercises.",
        path: "/reports/functional-tasks",
        icon: Languages,
        color: "bg-[#00CCFF]",
    },
];

export default function Reports() {
    const navigate = useNavigate();

    return (
        <div>
            <Header
                primaryTitle="Reports"
                secondaryTitle="View your learning progress and previous answers"
            />

            <div className="mx-auto min-h-screen bg-[#f7f9fc] p-5">
                <div className="flex flex-col gap-3.5">
                    {reportCategories.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.path}
                                onClick={() => navigate(item.path)}
                                className="flex cursor-pointer items-center rounded-2xl bg-white p-4 shadow-[0_6px_16px_rgba(0,0,0,0.06)] transition-transform duration-200 ease-out active:scale-[0.97]"
                            >
                                <div className={`mr-3.5 flex items-center justify-center rounded-xl p-2.5 text-white ${item.color}`}>
                                    <Icon size={20} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="mb-1 text-sm font-semibold text-[#343a40]">
                                        {item.title}
                                    </p>

                                    <p className="mb-0 text-xs text-[#6c757d]">
                                        {item.description}
                                    </p>
                                </div>

                                <div className="ml-3 text-[#adb5bd]">
                                    <ChevronRight size={22} />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}