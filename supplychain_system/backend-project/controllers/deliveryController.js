const { Op } = require('sequelize');

module.exports = (Delivery, Shipment) => {
    const createDelivery = async (req, res) => {
        try {
            const delivery = await Delivery.create(req.body);
            res.status(201).json(delivery);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    const getDeliveries = async (req, res) => {
        try {
            const { search } = req.query;
            let whereClause = {};
            if (search) {
                whereClause = {
                    [Op.or]: [
                        { deliveryCode: { [Op.like]: `%${search}%` } },
                        { deliveryStatus: { [Op.like]: `%${search}%` } }
                    ]
                };
            }
            const deliveries = await Delivery.findAll({
                where: whereClause,
                include: [{ model: Shipment, as: 'shipment' }],
                order: [['created_at', 'DESC']]
            });
            res.status(200).json(deliveries);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

    const updateDelivery = async (req, res) => {
        try {
            const { id } = req.params;
            const [updated] = await Delivery.update(req.body, { where: { id } });
            if (updated) {
                const updatedDelivery = await Delivery.findByPk(id, {
                    include: [{ model: Shipment, as: 'shipment' }]
                });
                return res.status(200).json(updatedDelivery);
            }
            throw new Error('Delivery not found');
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    const deleteDelivery = async (req, res) => {
        try {
            const { id } = req.params;
            const deleted = await Delivery.destroy({ where: { id } });
            if (deleted) {
                return res.status(200).json({ message: 'Delivery deleted' });
            }
            throw new Error('Delivery not found');
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    return { createDelivery, getDeliveries, updateDelivery, deleteDelivery };
};
