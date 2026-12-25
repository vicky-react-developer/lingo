import Loader from "../Loader";

interface SubmitAnswerButtonProps {
    onClick: () => void;
    submitting: boolean;
}

export default function SubmitAnswerButton({
    onClick,
    submitting
}: SubmitAnswerButtonProps) {
    return (
        <button
            className="mt-[25px] w-full h-[55px] border-none rounded-2xl bg-[#00ccff] text-white text-base font-semibold flex items-center justify-center gap-2 disabled:opacity-70"
            onClick={onClick}
            disabled={submitting}
        >
            Submit Answer

            {submitting && <Loader />}
        </button>
    );
}