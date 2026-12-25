"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        const transaction = await queryInterface.sequelize.transaction();

        try {
            await queryInterface.addColumn(
                "attempts",
                "activityType",
                {
                    type: Sequelize.ENUM(
                        "FUNCTIONAL_EXERCISE",
                        "ALL_TASK_EXERCISE",
                        "PASSAGE"
                    ),
                    allowNull: true
                },
                { transaction }
            );

            await queryInterface.addColumn(
                "attempts",
                "activityId",
                {
                    type: Sequelize.INTEGER,
                    allowNull: true
                },
                { transaction }
            );

            // Migrate Functional Task attempts
            await queryInterface.sequelize.query(
                `
                UPDATE attempts
                SET
                    activityType = 'FUNCTIONAL_EXERCISE',
                    activityId = exerciseId
                WHERE exerciseId IS NOT NULL
                `,
                { transaction }
            );

            // Migrate All Tasks attempts
            await queryInterface.sequelize.query(
                `
                UPDATE attempts
                SET
                    activityType = 'ALL_TASK_EXERCISE',
                    activityId = allTaskExerciseId
                WHERE allTaskExerciseId IS NOT NULL
                `,
                { transaction }
            );

            // Migrate Passage attempts
            await queryInterface.sequelize.query(
                `
                UPDATE attempts
                SET
                    activityType = 'PASSAGE',
                    activityId = passageId
                WHERE passageId IS NOT NULL
                `,
                { transaction }
            );

            await transaction.commit();

            console.log("Generic activity fields added and existing attempts migrated.");
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    },

    async down(queryInterface) {
        const transaction = await queryInterface.sequelize.transaction();

        try {
            await queryInterface.removeColumn(
                "attempts",
                "activityId",
                { transaction }
            );

            await queryInterface.removeColumn(
                "attempts",
                "activityType",
                { transaction }
            );

            await transaction.commit();
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }
};