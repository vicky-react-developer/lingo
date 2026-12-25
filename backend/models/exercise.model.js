
module.exports = (sequelize, DataTypes) => {
    const Exercise = sequelize.define("Exercise", {
        promptText: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        answerText: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        sortOrder: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 1
        }
    }, {
        tableName: "exercises"
    });

    return Exercise;
};
