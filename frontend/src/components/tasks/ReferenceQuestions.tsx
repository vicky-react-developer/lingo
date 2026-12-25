
import { useMemo, useState } from "react";
import { BookOpen, Search, X } from "lucide-react";
import type { AllTaskExercise } from "../../types/task";

interface ReferenceQuestionsProps {
    questions: AllTaskExercise[];
    taskTypeSlug: string;
    currentIndex: number;
}

export default function ReferenceQuestions({
    questions,
    taskTypeSlug,
    currentIndex
}: ReferenceQuestionsProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");

    const isRearranging = taskTypeSlug === "rearranging";

    const filteredQuestions = useMemo(() => {
        const keyword = search.toLowerCase().trim();

        if (!keyword) return questions;

        return questions.filter(question => {
            const text = isRearranging
                ? question.answerText
                : question.promptText;

            return text?.toLowerCase().includes(keyword);
        });
    }, [questions, search, isRearranging]);

    return (
        <>
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-blue-200 bg-white text-blue-600 hover:bg-blue-50 transition"
            >
                <BookOpen size={18} />
                Reference
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

                    <div className="bg-white w-full max-w-2xl max-h-[85vh] rounded-2xl shadow-xl flex flex-col">

                        <div className="flex items-center justify-between p-5">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-800">
                                    Reference
                                </h2>

                                <p className="text-sm text-gray-500 mt-1">
                                    {isRearranging
                                        ? "Review all correct sentences."
                                        : "Browse all questions."}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setIsOpen(false);
                                    setSearch("");
                                }}
                                className="p-2 rounded-lg hover:bg-gray-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-4">
                            <div className="relative">
                                <Search
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder={
                                        isRearranging
                                            ? "Search answers..."
                                            : "Search questions..."
                                    }
                                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-blue-400"
                                />
                            </div>
                        </div>

                        <div className="overflow-y-auto p-4 space-y-3">

                            {filteredQuestions.length > 0 ? (
                                filteredQuestions.map((question) => {
                                    const originalIndex = questions.findIndex(
                                        item => item.id === question.id
                                    );

                                    const content = isRearranging
                                        ? question.answerText
                                        : question.promptText;

                                    return (
                                        <button
                                            type="button"
                                            key={question.id}
                                            className={`w-full text-left p-4 rounded-xl border transition ${
                                                currentIndex === originalIndex
                                                    ? "border-blue-400 bg-blue-50"
                                                    : "border-gray-200 hover:bg-gray-50"
                                            }`}
                                        >
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="flex-1">
                                                    <p className="text-xs text-gray-400 mb-2">
                                                        Question {originalIndex + 1}
                                                    </p>

                                                    <p className="text-sm font-medium text-gray-800">
                                                        {content || "No content available"}
                                                    </p>
                                                </div>

                                                {currentIndex === originalIndex && (
                                                    <span className="text-xs text-blue-600 font-medium">
                                                        Current
                                                    </span>
                                                )}
                                            </div>
                                        </button>
                                    );
                                })
                            ) : (
                                <div className="text-center py-10">
                                    <p className="text-gray-500">
                                        No matching questions found.
                                    </p>
                                </div>
                            )}

                        </div>

                        <div className="p-4 border-t text-sm text-gray-500">
                            Showing {filteredQuestions.length} of {questions.length} items
                        </div>

                    </div>
                </div>
            )}
        </>
    );
}
