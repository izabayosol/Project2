const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Delivery = sequelize.define('Delivery', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        shipment_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        deliveryCode: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        deliveryDate: {
            type: DataTypes.DATEONLY,
            allowNull: false,
        },
        quantityDelivered: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        deliveryStatus: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    }, {
        tableName: 'deliveries',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: false,
    });

    return Delivery;
};
