const bcrypt = require('bcryptjs');

module.exports = async (User) => {
    try {
        const adminEmail = 'secureadmin@gmail.com';
        const adminPassword = 'admin@20066';

        const adminExists = await User.findOne({ where: { email: adminEmail } });

        if (!adminExists) {
            const hashedPassword = await bcrypt.hash(adminPassword, 10);
            await User.create({
                email: adminEmail,
                password: hashedPassword,
                role: 'admin'
            });
            console.log('Default admin account created successfully.');
        } else {
            console.log('Admin account already exists.');
        }
    } catch (error) {
        console.error('Error seeding admin user:', error);
    }
};
