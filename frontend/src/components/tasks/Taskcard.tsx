import { CheckCircle2 } from "lucide-react";

interface TaskCardProps {
    task: {
        id: number;
        title: string;
        slug: string;
        completed: number;
        correct: number;
        totalQuestions: number;
    };
    onSelect: () => void;
}

export default function TaskCard({ task, onSelect }: TaskCardProps) {
    const progress = task.totalQuestions > 0
        ? Math.round((task.completed / task.totalQuestions) * 100)
        : 0;

    return (
        <div
            onClick={onSelect}
            className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm cursor-pointer hover:shadow-md transition"
        >
            <div className="flex items-center justify-between gap-3">
                <div>
                    <h3 className="font-semibold text-[#202b3c]">
                        {task.title}
                    </h3>

                    <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center gap-1.5 text-green-600">
                            <CheckCircle2 size={16} />

                            <span className="text-sm font-medium">
                                {task.correct} / {task.totalQuestions} correct
                            </span>
                        </div>
                    </div>
                </div>

                <span className="text-sm font-semibold text-blue-600">
                    {progress}%
                </span>
            </div>

            <div className="w-full bg-gray-100 h-2 rounded-full mt-4 overflow-hidden">
                <div
                    className="bg-blue-500 h-full rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <p className="text-xs text-gray-500 mt-2">
                {task.completed} attempted out of {task.totalQuestions}
            </p>
        </div>
    );
}