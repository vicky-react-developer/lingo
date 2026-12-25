const {
    Part,
    TaskType,
    Exercise,
    Attempt,
    StudentAccess
} = require("../models");

const { Op } = require("sequelize");
const { normalizeAnswer } = require('../utils/formatter')

exports.getTasks = async (req, res) => {
    try {
        const userId = req.user.id;

        // Fetch all parts
        const parts = await Part.findAll({
            attributes: ["id", "title", "sortOrder"],
            order: [["sortOrder", "ASC"]],
            raw: true
        });

        // Fetch all task types
        const taskTypes = await TaskType.findAll({
            attributes: ["id", "title", "slug"],
            order: [["id", "ASC"]],
            raw: true
        });

        const partIds = parts.map(part => part.id);

        // Fetch exercises belonging to these parts
        const exercises = partIds.length
            ? await Exercise.findAll({
                where: {
                    partId: {
                        [Op.in]: partIds
                    }
                },
                attributes: ["id", "partId", "taskTypeId"],
                raw: true
            })
            : [];

        const exerciseIds = exercises.map(exercise => exercise.id);

        // Fetch student attempts
        const attempts = exerciseIds.length
            ? await Attempt.findAll({
                where: {
                    userId,
                    activityType: "ALL_TASK_EXERCISE",
                    activityId: {
                        [Op.in]: exerciseIds
                    }
                },
                attributes: ["id", "activityId", "isCorrect"],
                raw: true
            })
            : [];

        // Fetch student access
        const studentAccess = partIds.length
            ? await StudentAccess.findAll({
                where: {
                    userId,
                    resourceType: "PART",
                    resourceId: {
                        [Op.in]: partIds
                    }
                },
                attributes: ["resourceId", "isEnabled"],
                raw: true
            })
            : [];

        // Group exercises by Part and TaskType
        const exercisesMap = new Map();

        exercises.forEach(exercise => {
            const key = `${exercise.partId}_${exercise.taskTypeId}`;

            if (!exercisesMap.has(key)) {
                exercisesMap.set(key, []);
            }

            exercisesMap.get(key).push(exercise);
        });

        // Group attempts by exercise
        const attemptsMap = new Map();

        attempts.forEach(attempt => {
            const exerciseAttempts =
                attemptsMap.get(attempt.activityId) || [];

            exerciseAttempts.push(attempt);

            attemptsMap.set(attempt.activityId, exerciseAttempts);
        });

        // Map student access by Part
        const accessMap = new Map(
            studentAccess.map(access => [
                access.resourceId,
                Boolean(access.isEnabled)
            ])
        );

        // Build final response
        const data = parts.map(part => {
            const taskTypesData = taskTypes
                .map(taskType => {
                    const key = `${part.id}_${taskType.id}`;
                    const taskExercises = exercisesMap.get(key) || [];

                    if (taskExercises.length === 0) {
                        return null;
                    }

                    let completed = 0;
                    let correct = 0;

                    taskExercises.forEach(exercise => {
                        const exerciseAttempts =
                            attemptsMap.get(exercise.id) || [];

                        if (exerciseAttempts.length > 0) {
                            completed++;
                        }

                        if (
                            exerciseAttempts.some(
                                attempt => attempt.isCorrect
                            )
                        ) {
                            correct++;
                        }
                    });

                    return {
                        id: taskType.id,
                        title: taskType.title,
                        slug: taskType.slug,
                        completed,
                        correct,
                        totalQuestions: taskExercises.length
                    };
                })
                .filter(Boolean);

            return {
                id: part.id,
                title: part.title,
                sortOrder: part.sortOrder,
                isEnabled: accessMap.get(part.id) || false,
                taskTypes: taskTypesData
            };
        });

        return res.status(200).json({
            success: true,
            data
        });

    } catch (error) {
        console.log("getTasks error", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong while fetching tasks."
        });
    }
};

exports.getAllTaskExercises = async (req, res) => {
    try {
        const { partId, taskTypeId } = req.params;
        const userId = req.user.id;

        const access = await StudentAccess.findOne({
            where: {
                userId,
                resourceId: partId,
                resourceType: "PART",
                isEnabled: true
            }
        });

        if (!access) {
            return res.status(403).json({
                success: false,
                message: "You don't have access to this Part."
            });
        }

        const exercises = await Exercise.findAll({
            where: {
                partId,
                taskTypeId
            },
            order: [
                ["sortOrder", "ASC"],
                ["id", "ASC"]
            ],
            attributes: [
                "id",
                "partId",
                "taskTypeId",
                "promptText",
                "answerText",
                "sortOrder"
            ],
            raw: true
        });

        const exerciseIds = exercises.map(exercise => exercise.id);

        let attempts = [];

        if (exerciseIds.length > 0) {
            attempts = await Attempt.findAll({
                where: {
                    userId,
                    activityType: "ALL_TASK_EXERCISE",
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

    } catch (error) {
        console.log("getAllTaskExercises error", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error!"
        });
    }
};

exports.submitAllTaskExercise = async (req, res) => {
    try {
        const { allTaskExerciseId, userAnswer } = req.body;
        const userId = req.user.id;

        if (!allTaskExerciseId || !userAnswer?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Exercise and answer are required."
            });
        }

        const exercise = await Exercise.findByPk(allTaskExerciseId);

        if (!exercise) {
            return res.status(404).json({
                success: false,
                message: "Exercise not found."
            });
        }

        const access = await StudentAccess.findOne({
            where: {
                userId,
                resourceId: exercise.partId,
                resourceType: "PART",
                isEnabled: true
            }
        });

        if (!access) {
            return res.status(403).json({
                success: false,
                message: "You don't have access to this Part."
            });
        }

        const isCorrect =
            normalizeAnswer(userAnswer) ===
            normalizeAnswer(exercise.answerText);

        const attempt = await Attempt.create({
            userId,
            activityType: "ALL_TASK_EXERCISE",
            activityId: exercise.id,
            userAnswer: userAnswer.trim(),
            correctedAnswer: exercise.answerText,
            explanation: isCorrect
                ? "Correct! Well done."
                : "Incorrect. Please check the correct answer.",
            isCorrect
        });

        return res.json({
            success: true,
            data: {
                ...attempt.toJSON(),
                isCorrect,
                correctedAnswer: exercise.answerText
            }
        });

    } catch (error) {
        console.log("submitAllTaskExercise error", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error!"
        });
    }
};
