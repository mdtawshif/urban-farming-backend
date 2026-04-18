const JwtUtil = require('../utils/jwt');
const ApiError = require('../utils/ApiError');

class AuthMiddleware {

    authenticate(req, res, next) {

        try {

            const authHeader =
                req.headers.authorization;

            if (!authHeader) {
                throw new ApiError(
                    'No token provided',
                    401
                );
            }

            if (!authHeader.startsWith('Bearer ')) {
                throw new ApiError('Invalid token format', 401);
            }

            const token =
                authHeader.split(' ')[1];

            const decoded =
                JwtUtil.verifyToken(token);
            console.log('Decoded User:', decoded);
            req.user = decoded;

            next();

        } catch (error) {
            next(error);
        }

    }

}

module.exports =
    new AuthMiddleware();