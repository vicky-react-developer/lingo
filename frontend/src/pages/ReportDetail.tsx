import { useNavigate, useParams } from "react-router";
import {
    ArrowLeft,
    CheckCircle2,
    XCircle,
    Clock3,
    BookOpen,
    History,
} from "lucide-react";
import { useFetchAllTaskAttemptDetailsQuery } from "../state/api/report.api";


interface Attempt {
    id: number;
    userAnswer: string;
    correctedAnswer: string | null;
    explanation: string | null;
    isCorrect: boolean | number;
    score: number | null;
    createdAt: string;
}

const formatDate = (date: string) =>
    new Date(date).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });

export default function ReportDetail() {
    const navigate = useNavigate();
    const { exerciseId } = useParams();

    const {
        data,
        isLoading,
        isError,
    } = useFetchAllTaskAttemptDetailsQuery(Number(exerciseId), {
        skip: !exerciseId || Number.isNaN(Number(exerciseId)),
    });

    const exercise = data?.data?.exercise;
    const attempts: Attempt[] = data?.data?.attempts ?? [];

    const isRearranging = exercise?.taskTypeSlug === "rearranging";

    const questionLabel = isRearranging
        ? "Arrange the words"
        : exercise?.taskTypeSlug === "tamil-to-english"
            ? "Tamil Sentence"
            : exercise?.taskTypeSlug === "question-answer"
                ? "Question"
                : "Exercise";

    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#f7f8fc]">
                <p className="text-sm text-stone-500">
                    Loading exercise details...
                </p>
            </div>
        );
    }

    if (isError || !exercise) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-[#f7f8fc] p-5">
                <h2 className="font-semibold text-stone-800">
                    Unable to load exercise details
                </h2>
                <button
                    type="button"
                    onClick={() => navigate("/reports/all-tasks")}
                    className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white"
                >
                    Back to Report
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f7f8fc]">
            <div className="mx-auto max-w-4xl p-5 md:p-8">
                <button
                    type="button"
                    onClick={() => navigate("/reports/all-tasks")}
                    className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                    <ArrowLeft size={17} />
                    Back to All Tasks Report
                </button>

                <div className="mb-6">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                            {exercise.partTitle}
                        </span>
                        <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
                            {exercise.taskTypeTitle}
                        </span>
                    </div>

                    <h1 className="mt-3 text-2xl font-bold text-stone-900">
                        Exercise Details
                    </h1>

                    <p className="mt-1 text-sm text-stone-500">
                        Review your submitted answers and correct answers.
                    </p>
                </div>

                <div className="mb-5 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm md:p-7">
                    <div className="mb-4 flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                            <BookOpen size={19} />
                        </div>
                        <h2 className="font-semibold text-stone-800">
                            {questionLabel}
                        </h2>
                    </div>

                    <div className="rounded-xl bg-stone-50 p-5 text-center">
                        {exercise.promptText ? (
                            <p className="whitespace-pre-wrap text-lg font-medium leading-relaxed text-stone-800">
                                {exercise.promptText}
                            </p>
                        ) : (
                            <div>
                                <p className="text-sm text-stone-500">
                                    Arrange the words to form the correct sentence.
                                </p>
                                <p className="mt-2 font-medium text-stone-800">
                                    {exercise.answerText}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="mb-5 flex items-center justify-between">
                    <h2 className="font-semibold text-stone-900">
                        Your Attempts
                    </h2>
                    <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600">
                        {attempts.length} {attempts.length === 1 ? "Attempt" : "Attempts"}
                    </span>
                </div>

                <div className="flex flex-col gap-4">
                    {attempts.map((attempt, index) => {
                        const isCorrect = Boolean(attempt.isCorrect);
                        const correctAnswer =
                            attempt.correctedAnswer || exercise.answerText;

                        return (
                            <div
                                key={attempt.id}
                                className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 px-5 py-4">
                                    <div>
                                        <p className="font-semibold text-stone-800">
                                            Attempt {attempts.length - index}
                                        </p>
                                        <p className="mt-1 flex items-center gap-1.5 text-xs text-stone-400">
                                            <Clock3 size={13} />
                                            {formatDate(attempt.createdAt)}
                                        </p>
                                    </div>

                                    <span
                                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                                            isCorrect
                                                ? "bg-green-50 text-green-700"
                                                : "bg-red-50 text-red-700"
                                        }`}
                                    >
                                        {isCorrect ? (
                                            <CheckCircle2 size={15} />
                                        ) : (
                                            <XCircle size={15} />
                                        )}
                                        {isCorrect ? "Correct" : "Incorrect"}
                                    </span>
                                </div>

                                <div className="space-y-4 p-5">
                                    <div>
                                        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-stone-400">
                                            Your Answer
                                        </p>

                                        <div
                                            className={`rounded-xl border p-4 ${
                                                isCorrect
                                                    ? "border-green-100 bg-green-50/60"
                                                    : "border-red-100 bg-red-50/60"
                                            }`}
                                        >
                                            <p className="whitespace-pre-wrap text-sm leading-relaxed text-stone-800">
                                                {attempt.userAnswer || "No answer submitted"}
                                            </p>
                                        </div>
                                    </div>

                                    {!isCorrect && (
                                        <div>
                                            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-stone-400">
                                                Correct Answer
                                            </p>

                                            <div className="rounded-xl border border-green-100 bg-green-50/60 p-4">
                                                <p className="whitespace-pre-wrap text-sm leading-relaxed text-stone-800">
                                                    {correctAnswer || "Correct answer unavailable"}
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    {attempt.explanation && (
                                        <div>
                                            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-stone-400">
                                                Feedback
                                            </p>
                                            <p className="text-sm leading-relaxed text-stone-600">
                                                {attempt.explanation}
                                            </p>
                                        </div>
                                    )}

                                    {attempt.score !== null && (
                                        <p className="text-xs text-stone-500">
                                            Score: {attempt.score}
                                        </p>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {attempts.length === 0 && (
                    <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center text-sm text-stone-500">
                        No attempts found.
                    </div>
                )}

                <div className="mt-6 flex items-center gap-2 rounded-xl bg-blue-50 p-4 text-sm text-blue-700">
                    <History size={18} className="shrink-0" />
                    Your previous attempts are shown above, with the latest attempt first.
                </div>
            </div>
        </div>
    );
}