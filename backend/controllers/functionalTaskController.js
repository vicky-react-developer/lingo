const db = require("../models");
const { askAI, getPrompt } = require("../services/gemini.service");
const { Op } = require("sequelize");

const { FunctionalTask, FunctionalExercise, Attempt } = db;

exports.getTasks = async (req, res) => {
    try {
        const { category } = req.query;
        const userId = req.user.id;

        const tasks = await FunctionalTask.findAll({
            where: category ? { category } : {},
            attributes: ["id", "type", "title"],
            include: [
                {
                    model: FunctionalExercise,
                    attributes: ["id"],
                    required: false
                }
            ],
            order: [["id", "ASC"]]
        });

        const exerciseIds = tasks.flatMap(task =>
            (task.FunctionalExercises || []).map(exercise => exercise.id)
        );

        let attempts = [];

        if (exerciseIds.length > 0) {
            attempts = await Attempt.findAll({
                where: {
                    userId,
                    activityType: "FUNCTIONAL_EXERCISE",
                    activityId: {
                        [Op.in]: exerciseIds
                    }
                },
                attributes: ["id", "activityId", "isCorrect"],
                raw: true
            });
        }

        const attemptsByExercise = new Map();

        attempts.forEach(attempt => {
            const exerciseAttempts =
                attemptsByExercise.get(attempt.activityId) || [];

            exerciseAttempts.push(attempt);

            attemptsByExercise.set(
                attempt.activityId,
                exerciseAttempts
            );
        });

        const data = tasks.map(task => {
            const exercises = task.FunctionalExercises || [];

            const taskAttempts = exercises.flatMap(exercise =>
                attemptsByExercise.get(exercise.id) || []
            );

            const correctExerciseIds = new Set(
                taskAttempts
                    .filter(attempt => attempt.isCorrect)
                    .map(attempt => attempt.activityId)
            );

            return {
                id: task.id,
                type: task.type,
                title: task.title,
                completed: taskAttempts.length,
                totalQuestions: exercises.length,
                correct: correctExerciseIds.size
            };
        });

        return res.json({
            success: true,
            data
        });

    } catch (error) {
        console.error("getTasks error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch tasks"
        });
    }
};



exports.getFunctionalExercises = async (req, res) => {
    try {
        const { taskId } = req.params;
        const userId = req.user.id;

        const exercises = await FunctionalExercise.findAll({
            where: {
                taskId
            },
            order: [["id", "ASC"]],
            attributes: ["id", "englishSentence", "tamilSentence"],
            raw: true
        });

        const exerciseIds = exercises.map(exercise => exercise.id);

        let attempts = [];

        if (exerciseIds.length > 0) {
            attempts = await Attempt.findAll({
                where: {
                    userId,
                    activityType: "FUNCTIONAL_EXERCISE",
                    activityId: {
                        [Op.in]: exerciseIds
                    }
                },
                attributes: [
                    "id",
                    "activityId",
                    "userAnswer",
                    "correctedAnswer",
                    "explanation",
                    "isCorrect",
                    "score",
                    "createdAt"
                ],
                order: [["createdAt", "DESC"]],
                raw: true
            });
        }

        const attemptsByExercise = new Map();

        attempts.forEach(attempt => {
            const exerciseAttempts =
                attemptsByExercise.get(attempt.activityId) || [];

            exerciseAttempts.push(attempt);

            attemptsByExercise.set(
                attempt.activityId,
                exerciseAttempts
            );
        });

        const data = exercises.map(exercise => ({
            ...exercise,
            Attempts: attemptsByExercise.get(exercise.id) || []
        }));

        return res.json({
            success: true,
            data
        });

    } catch (e) {
        console.log("getFunctionalExercises error", e);

        return res.status(500).json({
            success: false
        });
    }
};

exports.submitFunctionalExercise = async (req, res) => {

    try {

        const {
            exerciseId,
            userAnswer,
            taskType
        } = req.body;

        const prompt = getPrompt(taskType, req.body)

        const ai = await askAI(prompt);

        const attempt = await Attempt.create({
            userId: req.user.id,
            activityType: "FUNCTIONAL_EXERCISE",
            activityId: exerciseId,
            userAnswer,
            correctedAnswer: ai.correctedText,
            explanation: ai.explanation,
            isCorrect: ai.isCorrect
        });

        return res.json({
            success: true,
            data: attempt
        });

    } catch (e) {

        console.log("submitTamilTranslation error", e);

        return res.status(500).json({
            success: false,
            message: "Internal server error!"
        });

    }
};
