import { ArrowLeft, ArrowRight } from "lucide-react";

interface QuestionProgressProps {
    answered: number;
    total: number;
    currentIndex: number;
    onPrevious: () => void;
    onNext: () => void;
}

export default function QuestionProgress({
    answered,
    total,
    currentIndex,
    onPrevious,
    onNext
}: QuestionProgressProps) {
    const progress = total > 0
        ? (answered / total) * 100
        : 0;

    const isLastQuestion = currentIndex === total - 1;

    return (
        <div className="flex items-center gap-3 mb-[30px]">
            {currentIndex !== 0 && (
                <button
                    className="border-none bg-white w-[42px] h-[42px] rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.08)] flex items-center justify-center shrink-0"
                    onClick={onPrevious}
                >
                    <ArrowLeft size={18} />
                </button>
            )}

            <div className="flex-1 h-2.5 bg-[#e8edf3] rounded-full overflow-hidden">
                <div
                    className="h-full bg-[#00ccff] rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <span className="text-[13px] font-semibold text-[#666] shrink-0">
                {answered} / {total}
            </span>

            {!isLastQuestion && (
                <button
                    className="border-none bg-white w-[42px] h-[42px] rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.08)] flex items-center justify-center shrink-0"
                    onClick={onNext}
                >
                    <ArrowRight size={18} />
                </button>
            )}
        </div>
    );
}