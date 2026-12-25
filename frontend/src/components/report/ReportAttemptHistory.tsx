import { CheckCircle2, XCircle } from "lucide-react";
import type { ReportAttempt } from "../../types/report";

interface Props {
    attempts: ReportAttempt[];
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

function ReportAttemptHistory({ attempts }: Props) {
    return (
        <div className="mt-4 space-y-3">
            {attempts.map((attempt) => (
                <div
                    key={attempt.id}
                    className="rounded-xl border border-[#e9ecef] bg-white p-4"
                >
                    <div className="mb-3 flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-[#343a40]">
                            Attempt
                        </p>

                        {attempt.isCorrect ? (
                            <span className="flex items-center gap-1 rounded-full bg-[#e8f8ee] px-2.5 py-1 text-xs font-semibold text-[#198754]">
                                <CheckCircle2 size={14} />
                                Correct
                            </span>
                        ) : (
                            <span className="flex items-center gap-1 rounded-full bg-[#fff0f0] px-2.5 py-1 text-xs font-semibold text-[#dc3545]">
                                <XCircle size={14} />
                                Incorrect
                            </span>
                        )}
                    </div>

                    <p className="mb-3 text-xs text-[#6c757d]">
                        {formatDate(attempt.createdAt)}
                    </p>

                    <div className="space-y-3">
                        <div>
                            <p className="mb-1 text-xs font-semibold text-[#6c757d]">
                                Your Answer
                            </p>
                            <p className="rounded-lg bg-[#f7f9fc] p-3 text-sm text-[#343a40]">
                                {attempt.userAnswer || "-"}
                            </p>
                        </div>

                        {!attempt.isCorrect && (
                            <>
                                {attempt.correctedAnswer && (
                                    <div>
                                        <p className="mb-1 text-xs font-semibold text-[#198754]">
                                            Correct Answer
                                        </p>
                                        <p className="rounded-lg bg-[#e8f8ee] p-3 text-sm text-[#198754]">
                                            {attempt.correctedAnswer}
                                        </p>
                                    </div>
                                )}

                                {attempt.explanation && (
                                    <div>
                                        <p className="mb-1 text-xs font-semibold text-[#6c757d]">
                                            Explanation
                                        </p>
                                        <p className="text-sm text-[#495057]">
                                            {attempt.explanation}
                                        </p>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default ReportAttemptHistory;