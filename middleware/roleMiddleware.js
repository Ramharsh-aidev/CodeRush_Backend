const authorize = (roles = []) => {
    // roles param can be a single role string (e.g. 'teacher')
    // or an array of roles (e.g. ['admin', 'teacher'])
    if (typeof roles === 'string') {
        roles = [roles];
    }

    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: 'Not authenticated' });
        }
        if (!roles.includes(req.user.userType)) {
            return res.status(403).json({ message: 'Forbidden: You do not have the required role to access this resource.' });
        }
        next();
    };
};

module.exports = { authorize };