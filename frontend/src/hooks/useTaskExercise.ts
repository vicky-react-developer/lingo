
import { useEffect, useState, useRef } from "react";
import useSpeech from "./useSpeech";
import type { FunctionalExerciseResponse, Attempt } from "../types/functionalTask";

interface UseTaskExerciseProps {
    questions: FunctionalExerciseResponse[];
    getResult: (question: FunctionalExerciseResponse) => Attempt | null;
    submitAnswer: (question: FunctionalExerciseResponse, answer: string) => Promise<Attempt>;
    onSubmitSuccess?: (result: Attempt) => void;
    onFinish: () => void;
}

export default function useTaskExercise({
    questions,
    getResult,
    submitAnswer,
    onSubmitSuccess,
    onFinish
}: UseTaskExerciseProps) {
    const { speak, stop } = useSpeech();

    const [answer, setAnswer] = useState("");
    const [currentIndex, setCurrentIndex] = useState(0);
    const [submitting, setSubmitting] = useState(false);

    const loadRef = useRef(false);

    const currentQuestion = questions[currentIndex] ?? null;
    const result = currentQuestion ? getResult(currentQuestion) : null;

    const answered = questions.filter(
        question => getResult(question) !== null
    ).length;

    const isLastQuestion = currentIndex === questions.length - 1;

    useEffect(() => {
        if (loadRef.current || questions.length === 0) return;

        const firstUnansweredIndex = questions.findIndex(
            item => item.Attempts.length === 0
        );

        setCurrentIndex(
            firstUnansweredIndex !== -1 ? firstUnansweredIndex : 0
        );

        loadRef.current = true;

        return () => {
            stop();
        };
    }, [stop, questions]);

    const handleSubmit = async () => {
        if (!answer.trim() || !currentQuestion || submitting) return;

        try {
            setSubmitting(true);

            const response = await submitAnswer(currentQuestion, answer);

            onSubmitSuccess?.(response);
        } catch (error) {
            console.error("Answer submission failed:", error);
            alert("Something went wrong!");
        } finally {
            setSubmitting(false);
        }
    };

    const handleNext = () => {
        stop();

        if (currentIndex < questions.length - 1) {
            setCurrentIndex(prev => prev + 1);
            setAnswer("");
        } else {
            onFinish();
        }
    };

    const handlePrevious = () => {
        stop();

        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
            setAnswer("");
        }
    };

    const handleSpeak = (text: string) => {
        if (text) speak(text);
    };

    return {
        answer,
        setAnswer,
        currentIndex,
        currentQuestion,
        result,
        answered,
        isLastQuestion,
        submitting,
        handleSubmit,
        handleNext,
        handlePrevious,
        handleSpeak,
        stop
    };
}
