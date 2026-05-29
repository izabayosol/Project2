const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Shipment = sequelize.define('Shipment', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        supplier_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        shipmentNumber: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        shipmentDate: {
            type: DataTypes.DATEONLY,
            allowNull: false,
        },
        shipmentStatus: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        destination: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    }, {
        tableName: 'shipments',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: false,
    });

    return Shipment;
};
