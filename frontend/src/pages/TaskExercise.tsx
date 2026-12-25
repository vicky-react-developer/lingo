
import { useMemo } from "react";
import { useLocation, useNavigate, useParams } from "react-router";

import Header from "../layouts/Header";
import DataState from "../components/DataState";

import AnswerInput from "../components/tasks/AnswerInput";
import MicButton from "../components/tasks/MicButton";
import QuestionProgress from "../components/tasks/QuestionProgress";
import SubmitAnswerButton from "../components/tasks/SubmitAnswerButton";
import AnswerFeedback from "../components/tasks/AnswerFeedback";
import ReferenceQuestions from "../components/tasks/ReferenceQuestions";

import useTaskExercise from "../hooks/useTaskExercise";

import {
    useFetchAllTaskExercisesQuery,
    useSubmitAllTaskExerciseMutation
} from "../state/api/task.api";

function shuffleWords(sentence: string) {
    const words = sentence.split(/\s+/);

    for (let i = words.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [words[i], words[j]] = [words[j], words[i]];
    }

    return words.join(" ");
}

export default function TaskExercise() {
    const { partId, taskTypeId } = useParams();

    const location = useLocation();
    const navigate = useNavigate();

    const {
        partTitle,
        taskTypeTitle,
        taskTypeSlug
    } = location.state || {};

    const { data, isLoading } = useFetchAllTaskExercisesQuery({
        partId: Number(partId),
        taskTypeId: Number(taskTypeId)
    });

    const [submitAllTaskExercise] = useSubmitAllTaskExerciseMutation();

    const questions = data?.data || [];

    const {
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
        handlePrevious
    } = useTaskExercise({
        questions,

        getResult: question => question.Attempts?.[0] || null,

        submitAnswer: async (question, userAnswer) => {
            const response = await submitAllTaskExercise({
                allTaskExerciseId: question.id,
                userAnswer
            }).unwrap();

            return response.data;
        },

        onFinish: () => navigate(-1)
    });

    const shuffledSentence = useMemo(() => {
        if (
            taskTypeSlug !== "rearranging" ||
            !currentQuestion?.answerText
        ) {
            return "";
        }

        return shuffleWords(currentQuestion.answerText);
    }, [
        currentQuestion?.id,
        currentQuestion?.answerText,
        taskTypeSlug
    ]);

    const getInstruction = () => {
        switch (taskTypeSlug) {
            case "tamil-to-english":
                return "Translate the Tamil sentence into English.";

            case "question-answer":
                return "Read the question and provide your answer.";

            case "rearranging":
                return "Arrange the words to make a correct sentence.";

            case "recall":
                return "Recall and type the correct answer.";

            default:
                return "Read the question and enter your answer.";
        }
    };

    return (
        <div>
            <Header
                primaryTitle={`${partTitle || "Part"} - ${taskTypeTitle || "Exercise"}`}
            />

            {isLoading ? (
                <DataState loading />
            ) : questions.length > 0 && currentQuestion ? (
                <div className="min-h-screen bg-[#f6f8fb] p-5 relative">

                    <div className="mb-6">
                        <QuestionProgress
                            answered={answered}
                            total={questions.length}
                            currentIndex={currentIndex}
                            onPrevious={handlePrevious}
                            onNext={handleNext}
                        />

                        <div className="flex justify-end">
                            <ReferenceQuestions
                                questions={questions}
                                taskTypeSlug={taskTypeSlug}
                                currentIndex={currentIndex}
                            />
                        </div>
                    </div>

                    <div className="max-w-3xl mx-auto mt-8">

                        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">

                            <p className="text-sm text-gray-500 mb-3">
                                {getInstruction()}
                            </p>

                            {taskTypeSlug === "rearranging" ? (
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                                        Arrange these words:
                                    </h3>

                                    <div className="flex flex-wrap gap-2">
                                        {shuffledSentence
                                            .split(" ")
                                            .map((word, index) => (
                                                <span
                                                    key={index}
                                                    className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg font-medium"
                                                >
                                                    {word}
                                                </span>
                                            ))}
                                    </div>
                                </div>
                            ) : (
                                <h3 className="text-xl font-semibold text-gray-800">
                                    {currentQuestion.promptText}
                                </h3>
                            )}

                        </div>

                        <AnswerInput
                            answer={result?.userAnswer || answer}
                            onChange={setAnswer}
                            disabled={Boolean(result)}
                        />

                        {!result && (
                            <>
                                <MicButton onText={setAnswer} />

                                <SubmitAnswerButton
                                    onClick={handleSubmit}
                                    submitting={submitting}
                                />
                            </>
                        )}

                        {result && (
                            <AnswerFeedback
                                result={result}
                                isLastQuestion={isLastQuestion}
                                onNext={handleNext}
                            />
                        )}

                    </div>
                </div>
            ) : (
                <DataState loading={false} />
            )}
        </div>
    );
}
