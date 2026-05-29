const bcrypt = require('bcryptjs');

module.exports = (User) => {
    const login = async (req, res) => {
        try {
            const { email, password } = req.body;
            const user = await User.findOne({ where: { email } });

            if (!user) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }

            req.session.userId = user.id;
            req.session.role = user.role;
            req.session.email = user.email;

            res.status(200).json({
                message: 'Login successful',
                user: { id: user.id, email: user.email, role: user.role }
            });
        } catch (error) {
            res.status(500).json({ message: 'Server error', error: error.message });
        }
    };

    const logout = (req, res) => {
        req.session.destroy((err) => {
            if (err) {
                return res.status(500).json({ message: 'Could not log out' });
            }
            res.clearCookie('connect.sid');
            res.status(200).json({ message: 'Logged out successfully' });
        });
    };

    const checkStatus = (req, res) => {
        if (req.session.userId) {
            res.status(200).json({
                isAuthenticated: true,
                user: { id: req.session.userId, email: req.session.email, role: req.session.role }
            });
        } else {
            res.status(200).json({ isAuthenticated: false });
        }
    };

    return { login, logout, checkStatus };
};
