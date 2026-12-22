
import jwt from "jsonwebtoken";

function authMiddleware(req, res, next) {
    try {
        console.log("AUTH MIDDLEWARE REACHED");
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = {
            id: decoded.userId
        };

        next();

    }  catch (error) {
    console.log("JWT ERROR:", error.message);

    return res.status(401).json({
        message: "Invalid or expired token"
    });
}
}

export default authMiddleware;
