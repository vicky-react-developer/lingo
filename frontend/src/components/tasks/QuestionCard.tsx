interface QuestionCardProps {
    taskType: string;
    tamilSentence?: string;
    englishSentence?: string;
}

export default function QuestionCard({
    taskType,
    tamilSentence,
    englishSentence
}: QuestionCardProps) {
    const title =
        taskType === "FIB"
            ? "Translate to English"
            : taskType === "OSM"
                ? "Form a Sentence"
                : "";

    return (
        <div className="bg-white rounded-[24px] p-[25px] shadow-[0_6px_20px_rgba(0,0,0,0.05)] mb-[25px]">
            <span className="bg-[#e9f9ff] text-[#00a5cf] px-3 py-1.5 rounded-full text-xs font-semibold">
                {title}
            </span>

            <div className="mt-3">
                {tamilSentence && (
                    <h4 className="mt-[18px] text-[28px] leading-[1.5] text-[#222]">
                        {tamilSentence}
                    </h4>
                )}

                {englishSentence && (
                    <h4 className="mt-[18px] text-[28px] leading-[1.5] text-[#222]">
                        {englishSentence}
                    </h4>
                )}
            </div>
        </div>
    );
}