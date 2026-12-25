interface AnswerInputProps {
    answer: string;
    onChange: (value: string) => void;
    disabled?: boolean;
}

export default function AnswerInput({
    answer,
    onChange,
    disabled = false
}: AnswerInputProps) {
    return (
        <div className="relative">
            <textarea
                value={answer}
                onChange={(e) => onChange(e.target.value)}
                className="w-full min-h-[150px] border-none outline-none rounded-[20px] p-[18px] text-base bg-white shadow-[0_6px_20px_rgba(0,0,0,0.05)] resize-none disabled:opacity-70"
                placeholder="Speak your Answer..."
                disabled={disabled}
            />
        </div>
    );
}