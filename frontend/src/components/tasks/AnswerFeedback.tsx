import { CheckCircle2, XCircle } from "lucide-react";

interface AnswerFeedbackProps {
    result: {
        isCorrect: boolean;
        userAnswer: string;
        correctedAnswer?: string | null;
        explanation?: string | null;
    };
    isLastQuestion: boolean;
    onNext: () => void;
}

export default function AnswerFeedback({
    result,
    isLastQuestion,
    onNext
}: AnswerFeedbackProps) {
    return (
        <div className="fixed left-0 right-0 bottom-0 bg-white rounded-t-[24px] p-[25px] shadow-[0_-10px_30px_rgba(0,0,0,0.1)] animate-[slideUp_0.25s_ease]">

            <div className="w-[50px] h-[5px] bg-[#ddd] rounded-full mx-auto mb-5" />

            <div
                className={`flex items-center gap-2.5 text-lg font-bold mb-5 ${
                    result.isCorrect
                        ? "text-[#00a76f]"
                        : "text-[#dc3545]"
                }`}
            >
                {result.isCorrect
                    ? <CheckCircle2 size={22} />
                    : <XCircle size={22} />
                }

                <span>
                    {result.isCorrect
                        ? "Congratulations!"
                        : "Needs Improvement"
                    }
                </span>
            </div>

            <div className="mb-[18px]">
                <label className="block text-[13px] font-semibold text-[#888] mb-[5px]">
                    Your Answer
                </label>

                <p className="m-0 text-[15px]">
                    {result.userAnswer}
                </p>
            </div>

            {result.correctedAnswer && (
                <div className="mb-[18px]">
                    <label className="block text-[13px] font-semibold text-[#888] mb-[5px]">
                        Correct Answer
                    </label>

                    <p className="m-0 text-[15px] text-[#00a76f] font-semibold">
                        {result.correctedAnswer}
                    </p>
                </div>
            )}

            {result.explanation && (
                <div className="mb-[18px]">
                    <label className="block text-[13px] font-semibold text-[#888] mb-[5px]">
                        Explanation
                    </label>

                    <p className="m-0 text-[15px]">
                        {result.explanation}
                    </p>
                </div>
            )}

            <button
                className="w-full h-[55px] border-none rounded-2xl bg-[#00cc66] text-white text-base font-semibold"
                onClick={onNext}
            >
                {isLastQuestion ? "Finish" : "Continue"}
            </button>
        </div>
    );
}