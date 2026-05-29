const initUser = require('./User');
const initSupplier = require('./Supplier');
const initShipment = require('./Shipment');
const initDelivery = require('./Delivery');

const setupModels = (sequelize) => {
    const User = initUser(sequelize);
    const Supplier = initSupplier(sequelize);
    const Shipment = initShipment(sequelize);
    const Delivery = initDelivery(sequelize);

    // Associations
    // Supplier (0,N) -------- (1,1) Shipment
    Supplier.hasMany(Shipment, { foreignKey: 'supplier_id', as: 'shipments' });
    Shipment.belongsTo(Supplier, { foreignKey: 'supplier_id', as: 'supplier' });

    // Shipment (0,N) -------- (1,1) Delivery
    Shipment.hasMany(Delivery, { foreignKey: 'shipment_id', as: 'deliveries' });
    Delivery.belongsTo(Shipment, { foreignKey: 'shipment_id', as: 'shipment' });

    return { User, Supplier, Shipment, Delivery };
};

module.exports = setupModels;
