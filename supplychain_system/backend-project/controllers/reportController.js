const { Op, fn, col } = require('sequelize');

module.exports = (Supplier, Shipment, Delivery) => {
    const getReportData = async (startDate, endDate) => {
        // Ensure dates are valid and cover the entire day
        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);

        const dateFilter = {
            created_at: {
                [Op.between]: [start, end]
            }
        };

        console.log(`Fetching report from ${start.toISOString()} to ${end.toISOString()}`);

        try {
            const totalSuppliers = await Supplier.count();
            const totalShipments = await Shipment.count({ where: dateFilter });
            const totalDeliveries = await Delivery.count({ where: dateFilter });
            const totalQuantityResult = await Delivery.sum('quantityDelivered', { where: dateFilter });
            const totalQuantity = totalQuantityResult || 0;

            const shipmentStatus = await Shipment.findAll({
                where: dateFilter,
                attributes: ['shipmentStatus', [fn('COUNT', col('id')), 'count']],
                group: ['shipmentStatus'],
                raw: true
            });

            const deliveryStatus = await Delivery.findAll({
                where: dateFilter,
                attributes: ['deliveryStatus', [fn('COUNT', col('id')), 'count']],
                group: ['deliveryStatus'],
                raw: true
            });

            const recentShipments = await Shipment.findAll({
                where: dateFilter,
                limit: 10,
                order: [['created_at', 'DESC']],
                include: [{ model: Supplier, as: 'supplier' }]
            });

            return {
                totalSuppliers,
                totalShipments,
                totalDeliveries,
                totalQuantity,
                shipmentStatus,
                deliveryStatus,
                recentShipments
            };
        } catch (error) {
            console.error('Database error in getReportData:', error);
            throw error;
        }
    };

    const dailyReport = async (req, res) => {
        try {
            const now = new Date();
            const report = await getReportData(now, now);
            res.status(200).json(report);
        } catch (error) {
            res.status(500).json({ message: 'Error generating daily report', error: error.message });
        }
    };

    const weeklyReport = async (req, res) => {
        try {
            const end = new Date();
            const start = new Date();
            start.setDate(start.getDate() - 7);
            const report = await getReportData(start, end);
            res.status(200).json(report);
        } catch (error) {
            res.status(500).json({ message: 'Error generating weekly report', error: error.message });
        }
    };

    const monthlyReport = async (req, res) => {
        try {
            const end = new Date();
            const start = new Date();
            start.setMonth(start.getMonth() - 1);
            const report = await getReportData(start, end);
            res.status(200).json(report);
        } catch (error) {
            res.status(500).json({ message: 'Error generating monthly report', error: error.message });
        }
    };

    const yearlyReport = async (req, res) => {
        try {
            const end = new Date();
            const start = new Date();
            start.setFullYear(start.getFullYear() - 1);
            const report = await getReportData(start, end);
            res.status(200).json(report);
        } catch (error) {
            res.status(500).json({ message: 'Error generating yearly report', error: error.message });
        }
    };

    const customReport = async (req, res) => {
        try {
            const { startDate, endDate } = req.query;
            if (!startDate || !endDate) {
                return res.status(400).json({ message: 'Start and end dates are required' });
            }
            const report = await getReportData(startDate, endDate);
            res.status(200).json(report);
        } catch (error) {
            res.status(500).json({ message: 'Error generating custom report', error: error.message });
        }
    };

    return { dailyReport, weeklyReport, monthlyReport, yearlyReport, customReport };
};
