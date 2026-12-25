const { Op } = require("sequelize");
const { Passage, Attempt } = require("../models");
const { askAI, getPrompt } = require("../services/gemini.service");

exports.getAllPassages = async (req, res) => {
    try {
        const { mode } = req.query;
        const userId = req.user.id;

        const passages = await Passage.findAll({
            where: { mode },
            attributes: ["id", "tamilText"],
            order: [["createdAt", "ASC"]],
            raw: true
        });

        let attempts = [];

        if (mode === "Translation" && passages.length > 0) {
            const passageIds = passages.map(passage => passage.id);

            attempts = await Attempt.findAll({
                where: {
                    userId,
                    activityType: "PASSAGE",
                    activityId: {
                        [Op.in]: passageIds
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

        const attemptsMap = new Map();

        attempts.forEach(attempt => {
            const passageAttempts =
                attemptsMap.get(attempt.activityId) || [];

            passageAttempts.push(attempt);

            attemptsMap.set(attempt.activityId, passageAttempts);
        });

        const data = passages.map(passage => ({
            ...passage,
            Attempts: attemptsMap.get(passage.id) || []
        }));

        return res.json({
            success: true,
            data
        });

    } catch (error) {
        console.error("Fetch passages error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch passages"
        });
    }
};

exports.getPassageById = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const passage = await Passage.findOne({
            where: { id },
            attributes: ["id", "tamilText"],
            raw: true
        });

        if (!passage) {
            return res.status(404).json({
                success: false,
                message: "Passage not found"
            });
        }

        const attempts = await Attempt.findAll({
            where: {
                userId,
                activityType: "PASSAGE",
                activityId: passage.id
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

        return res.json({
            success: true,
            data: {
                ...passage,
                Attempts: attempts
            }
        });

    } catch (error) {
        console.error("Fetch passage error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

exports.submitPassageTranslation = async (req, res) => {
    try {

        const { tamilText, translation, passageId } = req.body;
        const { id: userId } = req.user;

        if (!tamilText || !translation) {
            return res.status(400).json({
                success: false,
                message: "Passage and translation are required"
            });
        }

        const prompt = getPrompt("passageTranslation", req.body)

        const aiResult = await askAI(prompt);

        const attempt = await Attempt.create({
            userId,
            activityType: "PASSAGE",
            activityId: passageId,
            userAnswer: translation,
            correctedAnswer: aiResult.correctedText,
            explanation: aiResult.explanation,
            isCorrect: aiResult.isCorrect,
            score: aiResult.score
        });

        return res.status(200).json({
            success: true,
            data: attempt
        });

    } catch (e) {

        console.log("submitPassageTranslation error:", e);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });

    }
}