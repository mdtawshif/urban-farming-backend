const AuthService = require('./auth.service');
const JwtUtil = require('../../utils/jwt');
const ApiResponse = require('../../utils/ApiResponse');

class AuthController {

    async register(req, res, next) {
        try {

            const { email, password, name } = req.body;

            if (!email || !password || !name) {
                throw new ApiError('All fields are required', 400);
            }

            const user =
                await AuthService.register(req.body);

            const token =
                JwtUtil.generateToken({
                    id: user.id,
                    role: user.role,
                    email: user.email
                });

            return ApiResponse.success(
                res,
                'User registered successfully',
                {
                    token,
                    user
                },
                201
            );

        } catch (error) {
            next(error);
        }
    }

    async login(req, res, next) {
        try {

            const user =
                await AuthService.login(
                    req.body
                );

            const token =
                JwtUtil.generateToken({
                    id: user.id,
                    role: user.role,
                    email: user.email
                });

            return ApiResponse.success(
                res,
                'Login successful',
                {
                    token,
                    user
                }
            );

        } catch (error) {
            next(error);
        }
    }

}

module.exports = new AuthController();