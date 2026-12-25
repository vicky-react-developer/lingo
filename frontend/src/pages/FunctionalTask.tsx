
import { useLocation, useNavigate, useParams } from "react-router";
import Header from "../layouts/Header";
import DataState from "../components/DataState";
import QuestionCard from "../components/tasks/QuestionCard";
import AnswerInput from "../components/tasks/AnswerInput";
import MicButton from "../components/tasks/MicButton";
import QuestionProgress from "../components/tasks/QuestionProgress";
import SubmitAnswerButton from "../components/tasks/SubmitAnswerButton";
import AnswerFeedback from "../components/tasks/AnswerFeedback";
import useTaskExercise from "../hooks/useTaskExercise";
import {
    useFetchFunctionalExercisesQuery,
    useSubmitFunctionalExerciseMutation
} from "../state/api/functionalTask.api";

export default function FunctionalTask() {
    const { taskId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const { taskType, taskTitle } = location.state || {};

    const { data, isLoading } = useFetchFunctionalExercisesQuery(Number(taskId));
    const [submitFunctionalExercise] = useSubmitFunctionalExerciseMutation();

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
            const response = await submitFunctionalExercise({
                tamilSentence: question.tamilSentence,
                englishSentence: question.englishSentence,
                userAnswer,
                exerciseId: question.id,
                taskType
            }).unwrap();

            return response.data;
        },
        onSubmitSuccess: () => {
            // The query should be invalidated by the mutation.
        },
        onFinish: () => navigate(-1)
    });

    return (
        <div>
            <Header primaryTitle={taskTitle} />

            {(questions.length > 0 && currentQuestion) ? (
                <div className="min-h-screen bg-[#f6f8fb] p-5 relative">
                    <QuestionProgress
                        answered={answered}
                        total={questions.length}
                        currentIndex={currentIndex}
                        onPrevious={handlePrevious}
                        onNext={handleNext}
                    />

                    <QuestionCard
                        taskType={taskType}
                        tamilSentence={currentQuestion.tamilSentence}
                        englishSentence={currentQuestion.englishSentence}
                    />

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
            ) : (
                <DataState loading={isLoading} />
            )}
        </div>
    );
}
