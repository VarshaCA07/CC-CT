const jwt = require('jsonwebtoken');
const JWT_SECRET = 'your_jwt_secret_key';

module.exports = function (req, res, next) {
    const tokenHeader = req.header('Authorization');
    if (!tokenHeader) return res.status(401).json({ message: 'No token, authorization denied' });

    try {
        const token = tokenHeader.split(' ')[1];
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        res.status(401).json({ message: 'Token is not valid' });
    }
};
