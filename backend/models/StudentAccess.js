
module.exports = (sequelize, DataTypes) => {
    const StudentAccess = sequelize.define(
        "StudentAccess",
        {
            userId: {
                type: DataTypes.INTEGER,
                allowNull: false
            },
            resourceId: {
                type: DataTypes.INTEGER,
                allowNull: false
            },
            resourceType: {
                type: DataTypes.STRING(50),
                allowNull: false,
                defaultValue: "PART"
            },
            isEnabled: {
                type: DataTypes.BOOLEAN,
                allowNull: false,
                defaultValue: false
            }
        },
        {
            tableName: "student_access",
            indexes: [
                {
                    unique: true,
                    fields: ["userId", "resourceType", "resourceId"]
                }
            ]
        }
    );

    return StudentAccess;
};
