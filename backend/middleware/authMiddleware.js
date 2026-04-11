const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies && req.cookies.token) {
        // Optional: fallback to cookie if token exists there
        token = req.cookies.token;
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token provided' });
    }

    try {
        // Verify token using JWT_SECRET from environment variables
        const jwtSecret = process.env.JWT_SECRET || 'your_default_secret_key';
        const decoded = jwt.verify(token, jwtSecret);

        // Attach decoded payload (usually contains user id and role) to the request object
        req.user = decoded;

        next();
    } catch (error) {
        console.error('Token verification failed:', error.message);
        return res.status(401).json({ message: 'Not authorized, token invalid or expired' });
    }
};

module.exports = verifyToken;
