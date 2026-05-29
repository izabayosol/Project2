const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Supplier = sequelize.define('Supplier', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        supplierCode: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        supplierName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        telephone: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        address: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                isEmail: true,
            },
        },
    }, {
        tableName: 'suppliers',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: false,
    });

    return Supplier;
};
