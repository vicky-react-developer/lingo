import VoiceRecorder from "../VoiceRecorder";

interface MicButtonProps {
    onText: (value: string) => void;
}

export default function MicButton({ onText }: MicButtonProps) {
    return (
        <div className="flex justify-center mt-3">
            <VoiceRecorder onText={onText} />
        </div>
    );
}