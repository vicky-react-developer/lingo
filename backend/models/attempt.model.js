module.exports = (sequelize, DataTypes) => {
    const Attempt = sequelize.define("Attempt", {
        activityType: {
            type: DataTypes.ENUM(
                "FUNCTIONAL_EXERCISE",
                "ALL_TASK_EXERCISE",
                "PASSAGE"
            ),
            allowNull: false
        },

        activityId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        userAnswer: {
            type: DataTypes.TEXT,
            allowNull: false
        },

        correctedAnswer: {
            type: DataTypes.TEXT
        },

        explanation: {
            type: DataTypes.TEXT
        },

        isCorrect: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        },

        score: {
            type: DataTypes.INTEGER
        }
    }, {
        tableName: "attempts",
        indexes: [
            {
                fields: ["userId", "activityType", "activityId"]
            }
        ]
    });

    return Attempt;
};