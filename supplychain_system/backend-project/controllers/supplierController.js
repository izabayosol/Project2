const { Op } = require('sequelize');

module.exports = (Supplier) => {
    const createSupplier = async (req, res) => {
        try {
            const supplier = await Supplier.create(req.body);
            res.status(201).json(supplier);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    const getSuppliers = async (req, res) => {
        try {
            const { search } = req.query;
            let whereClause = {};
            if (search) {
                whereClause = {
                    [Op.or]: [
                        { supplierCode: { [Op.like]: `%${search}%` } },
                        { supplierName: { [Op.like]: `%${search}%` } },
                        { email: { [Op.like]: `%${search}%` } }
                    ]
                };
            }
            const suppliers = await Supplier.findAll({ where: whereClause, order: [['created_at', 'DESC']] });
            res.status(200).json(suppliers);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

    const updateSupplier = async (req, res) => {
        try {
            const { id } = req.params;
            const [updated] = await Supplier.update(req.body, { where: { id } });
            if (updated) {
                const updatedSupplier = await Supplier.findByPk(id);
                return res.status(200).json(updatedSupplier);
            }
            throw new Error('Supplier not found');
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    const deleteSupplier = async (req, res) => {
        try {
            const { id } = req.params;
            const deleted = await Supplier.destroy({ where: { id } });
            if (deleted) {
                return res.status(200).json({ message: 'Supplier deleted' });
            }
            throw new Error('Supplier not found');
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    return { createSupplier, getSuppliers, updateSupplier, deleteSupplier };
};
