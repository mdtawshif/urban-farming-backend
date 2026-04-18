const UserService =
    require('./user.service');

const ApiResponse =
    require('../../utils/ApiResponse');

class UserController {

    async getMe(req, res, next) {

        try {

            const user =
                await UserService.getMe(
                    req.user.id
                );

            return ApiResponse.success(
                res,
                'User profile fetched',
                user
            );

        } catch (error) {
            next(error);
        }

    }

    async updateProfile(
        req,
        res,
        next
    ) {

        try {

            const user =
                await UserService.updateProfile(
                    req.user.id,
                    req.body
                );

            return ApiResponse.success(
                res,
                'Profile updated',
                user
            );

        } catch (error) {
            next(error);
        }

    }

    async getAll(req, res, next) {

        try {

            const users =
                await UserService.getAllUsers(
                    req.query
                );

            return ApiResponse.success(
                res,
                'Users fetched',
                users
            );

        } catch (error) {
            next(error);
        }

    }

    async getById(req, res, next) {

        try {

            const user =
                await UserService.getUserById(
                    req.params.id
                );

            return ApiResponse.success(
                res,
                'User fetched',
                user
            );

        } catch (error) {
            next(error);
        }

    }

    async updateStatus(
        req,
        res,
        next
    ) {

        try {

            const user =
                await UserService.updateUserStatus(
                    req.params.id,
                    req.body.status
                );

            return ApiResponse.success(
                res,
                'User status updated',
                user
            );

        } catch (error) {
            next(error);
        }

    }

}

module.exports =
    new UserController();