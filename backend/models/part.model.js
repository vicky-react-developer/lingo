
module.exports = (sequelize, DataTypes) => {

    const Part = sequelize.define("Part", {

        title: {
            type: DataTypes.STRING(50),
            allowNull: false
        },

        sortOrder: {
            type: DataTypes.INTEGER,
            allowNull: false
        }

    }, {
        tableName: "parts"
    });

    return Part;
};
