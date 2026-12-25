const {
    Attempt,
    Exercise,
    Part,
    TaskType,
    FunctionalExercise,
    FunctionalTask
} = require("../models");

const { Op } = require("sequelize");

// Group attempts by activityId
const groupAttemptsByActivity = (attempts) => {
    const map = new Map();

    attempts.forEach(attempt => {
        const key = String(attempt.activityId);

        if (!map.has(key)) {
            map.set(key, []);
        }

        map.get(key).push(attempt);
    });

    return map;
};

// Get latest date from a group
const getLatestDate = (attempts) => {
    return attempts.reduce((latest, attempt) => {
        const date = new Date(attempt.createdAt);

        return !latest || date > latest ? date : latest;
    }, null);
};

// Get All Tasks report groups
exports.getAllTasksReport = async (req, res) => {
    try {
        const userId = req.user.id;

        const attempts = await Attempt.findAll({
            where: {
                userId,
                activityType: "ALL_TASK_EXERCISE"
            },
            attributes: ["id", "activityId", "createdAt"],
            order: [["createdAt", "DESC"]],
            raw: true
        });

        const exerciseIds = [
            ...new Set(attempts.map(attempt => attempt.activityId))
        ];

        if (!exerciseIds.length) {
            return res.json({
                success: true,
                data: []
            });
        }

        const exercises = await Exercise.findAll({
            where: {
                id: {
                    [Op.in]: exerciseIds
                }
            },
            attributes: ["id", "partId", "taskTypeId"],
            raw: true
        });

        const partIds = [...new Set(exercises.map(item => item.partId))];

        const taskTypeIds = [
            ...new Set(exercises.map(item => item.taskTypeId))
        ];

        const [parts, taskTypes] = await Promise.all([
            Part.findAll({
                where: {
                    id: {
                        [Op.in]: partIds
                    }
                },
                attributes: ["id", "title"],
                raw: true
            }),

            TaskType.findAll({
                where: {
                    id: {
                        [Op.in]: taskTypeIds
                    }
                },
                attributes: ["id", "title", "slug"],
                raw: true
            })
        ]);

        const partsMap = new Map(
            parts.map(part => [String(part.id), part])
        );

        const taskTypesMap = new Map(
            taskTypes.map(taskType => [String(taskType.id), taskType])
        );

        const attemptsMap = groupAttemptsByActivity(attempts);

        const groupsMap = new Map();

        exercises.forEach(exercise => {
            const exerciseAttempts =
                attemptsMap.get(String(exercise.id)) || [];

            if (!exerciseAttempts.length) return;

            const groupKey = `${exercise.partId}_${exercise.taskTypeId}`;

            if (!groupsMap.has(groupKey)) {
                const part = partsMap.get(String(exercise.partId));
                const taskType = taskTypesMap.get(
                    String(exercise.taskTypeId)
                );

                groupsMap.set(groupKey, {
                    partId: exercise.partId,
                    taskTypeId: exercise.taskTypeId,
                    partTitle: part?.title || "",
                    taskTypeTitle: taskType?.title || "",
                    taskTypeSlug: taskType?.slug || "",
                    partTask: `${part?.title || "Part"} - ${taskType?.title || "Task"}`,
                    createdAt: null
                });
            }

            const group = groupsMap.get(groupKey);
            const latestDate = getLatestDate(exerciseAttempts);

            if (!group.createdAt || latestDate > new Date(group.createdAt)) {
                group.createdAt = latestDate;
            }
        });

        const data = Array.from(groupsMap.values()).sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );

        return res.json({
            success: true,
            data
        });

    } catch (error) {
        console.log("getAllTasksReport error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch All Tasks report."
        });
    }
};

// Get Functional Tasks report groups
exports.getFunctionalTasksReport = async (req, res) => {
    try {
        const userId = req.user.id;

        const attempts = await Attempt.findAll({
            where: {
                userId,
                activityType: "FUNCTIONAL_EXERCISE"
            },
            attributes: ["id", "activityId", "createdAt"],
            order: [["createdAt", "DESC"]],
            raw: true
        });

        const exerciseIds = [
            ...new Set(attempts.map(attempt => attempt.activityId))
        ];

        if (!exerciseIds.length) {
            return res.json({
                success: true,
                data: []
            });
        }

        const exercises = await FunctionalExercise.findAll({
            where: {
                id: {
                    [Op.in]: exerciseIds
                }
            },
            attributes: ["id", "taskId"],
            raw: true
        });

        const taskIds = [
            ...new Set(exercises.map(exercise => exercise.taskId))
        ];

        const tasks = await FunctionalTask.findAll({
            where: {
                id: {
                    [Op.in]: taskIds
                }
            },
            attributes: ["id", "title", "type", "category"],
            raw: true
        });

        const tasksMap = new Map(
            tasks.map(task => [String(task.id), task])
        );

        const attemptsMap = groupAttemptsByActivity(attempts);

        const groupsMap = new Map();

        exercises.forEach(exercise => {
            const exerciseAttempts =
                attemptsMap.get(String(exercise.id)) || [];

            if (!exerciseAttempts.length) return;

            const groupKey = String(exercise.taskId);

            if (!groupsMap.has(groupKey)) {
                const task = tasksMap.get(groupKey);

                groupsMap.set(groupKey, {
                    taskId: exercise.taskId,
                    title: task?.title || "Functional Task",
                    taskType: task?.type || "",
                    category: task?.category || "",
                    partTask: task?.title || "Functional Task",
                    createdAt: null
                });
            }

            const group = groupsMap.get(groupKey);
            const latestDate = getLatestDate(exerciseAttempts);

            if (!group.createdAt || latestDate > new Date(group.createdAt)) {
                group.createdAt = latestDate;
            }
        });

        const data = Array.from(groupsMap.values()).sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );

        return res.json({
            success: true,
            data
        });

    } catch (error) {
        console.log("getFunctionalTasksReport error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch Functional Tasks report."
        });
    }
};

// Get all attempts belonging to an All Tasks group
exports.getAllTasksReportDetails = async (req, res) => {
    try {
        const { partId, taskTypeId } = req.params;
        const userId = req.user.id;

        const exercises = await Exercise.findAll({
            where: {
                partId,
                taskTypeId
            },
            attributes: [
                "id",
                "partId",
                "taskTypeId",
                "promptText",
                "answerText",
                "sortOrder"
            ],
            order: [
                ["sortOrder", "ASC"],
                ["id", "ASC"]
            ],
            raw: true
        });

        const exerciseIds = exercises.map(exercise => exercise.id);

        if (!exerciseIds.length) {
            return res.status(404).json({
                success: false,
                message: "Report group not found."
            });
        }

        const attempts = await Attempt.findAll({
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
            order: [
                ["createdAt", "DESC"],
                ["id", "DESC"]
            ],
            raw: true
        });

        const attemptsMap = groupAttemptsByActivity(attempts);

        const data = exercises
            .map(exercise => ({
                ...exercise,
                Attempts: attemptsMap.get(String(exercise.id)) || []
            }))
            .filter(exercise => exercise.Attempts.length > 0);

        const [part, taskType] = await Promise.all([
            Part.findByPk(partId, {
                attributes: ["id", "title"]
            }),
            TaskType.findByPk(taskTypeId, {
                attributes: ["id", "title", "slug"]
            })
        ]);

        return res.json({
            success: true,
            group: {
                partId: Number(partId),
                taskTypeId: Number(taskTypeId),
                partTask: `${part?.title || "Part"} - ${taskType?.title || "Task"}`
            },
            data
        });

    } catch (error) {
        console.log("getAllTasksReportDetails error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch report details."
        });
    }
};

// Get all attempts belonging to a Functional Task group
exports.getFunctionalTasksReportDetails = async (req, res) => {
    try {
        const { taskId } = req.params;
        const userId = req.user.id;

        const task = await FunctionalTask.findByPk(taskId, {
            attributes: ["id", "title", "type", "category"]
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Functional Task not found."
            });
        }

        const exercises = await FunctionalExercise.findAll({
            where: {
                taskId
            },
            attributes: [
                "id",
                "taskId",
                "englishSentence",
                "tamilSentence"
            ],
            order: [["id", "ASC"]],
            raw: true
        });

        const exerciseIds = exercises.map(exercise => exercise.id);

        const attempts = exerciseIds.length
            ? await Attempt.findAll({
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
                order: [
                    ["createdAt", "DESC"],
                    ["id", "DESC"]
                ],
                raw: true
            })
            : [];

        const attemptsMap = groupAttemptsByActivity(attempts);

        const data = exercises
            .map(exercise => ({
                ...exercise,
                Attempts: attemptsMap.get(String(exercise.id)) || []
            }))
            .filter(exercise => exercise.Attempts.length > 0);

        return res.json({
            success: true,
            group: {
                taskId: task.id,
                title: task.title,
                type: task.type,
                category: task.category
            },
            data
        });

    } catch (error) {
        console.log("getFunctionalTasksReportDetails error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch report details."
        });
    }
};