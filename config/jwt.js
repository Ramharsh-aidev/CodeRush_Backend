module.exports = {
    jwtSecret: process.env.JWT_SECRET || 'your_super_secret_jwt_key', // Use a strong secret in production
    jwtExpiresIn: '1h'
};