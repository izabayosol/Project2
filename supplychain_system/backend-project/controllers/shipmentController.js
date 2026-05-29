const { Op } = require('sequelize');

module.exports = (Shipment, Supplier) => {
    const createShipment = async (req, res) => {
        try {
            const shipment = await Shipment.create(req.body);
            res.status(201).json(shipment);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    const getShipments = async (req, res) => {
        try {
            const { search } = req.query;
            let whereClause = {};
            if (search) {
                whereClause = {
                    [Op.or]: [
                        { shipmentNumber: { [Op.like]: `%${search}%` } },
                        { destination: { [Op.like]: `%${search}%` } },
                        { shipmentStatus: { [Op.like]: `%${search}%` } }
                    ]
                };
            }
            const shipments = await Shipment.findAll({
                where: whereClause,
                include: [{ model: Supplier, as: 'supplier' }],
                order: [['created_at', 'DESC']]
            });
            res.status(200).json(shipments);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

    const updateShipment = async (req, res) => {
        try {
            const { id } = req.params;
            const [updated] = await Shipment.update(req.body, { where: { id } });
            if (updated) {
                const updatedShipment = await Shipment.findByPk(id, {
                    include: [{ model: Supplier, as: 'supplier' }]
                });
                return res.status(200).json(updatedShipment);
            }
            throw new Error('Shipment not found');
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    const deleteShipment = async (req, res) => {
        try {
            const { id } = req.params;
            const deleted = await Shipment.destroy({ where: { id } });
            if (deleted) {
                return res.status(200).json({ message: 'Shipment deleted' });
            }
            throw new Error('Shipment not found');
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    return { createShipment, getShipments, updateShipment, deleteShipment };
};
