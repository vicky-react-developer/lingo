
module.exports = (sequelize, DataTypes) => {

    const TaskType = sequelize.define("TaskType", {

        title: {
            type: DataTypes.STRING(100),
            allowNull: false
        },

        slug: {
            type: DataTypes.STRING(50),
            allowNull: false,
            unique: true
        }

    }, {
        tableName: "task_types"
    });

    return TaskType;
};
