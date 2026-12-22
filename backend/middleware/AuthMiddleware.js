import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    //  Check authorization header
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Authentication required"
        });
    }

    const token = authHeader.split(" ")[1];


    try {
        const decoded = jwt.verify(token, process.env.JWT_KEY,  { algorithms: ["HS256"] });
        if (!decoded._id) {
            return res.status(401).json({
                message: "Invalid token payload"
            });
        }
        req.user = {
            _id: decoded._id
        }
        next()
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                message: "Token expired. Please login again"
            });
        }

        return res.status(401).json({
            message: "Invalid authentication token"
        });
    }
}

export default authMiddleware