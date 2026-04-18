const CommunityService =
    require('./community.service');

const ApiResponse =
    require('../../utils/ApiResponse');

class CommunityController {

    async create(req, res, next) {

        try {

            const post =
                await CommunityService.createPost(
                    req.user.id,
                    req.body
                );

            return ApiResponse.success(
                res,
                'Post created',
                post,
                201
            );

        } catch (error) {
            next(error);
        }

    }

    async getAll(req, res, next) {

        try {

            const result =
                await CommunityService.getAllPosts(
                    req.query
                );

            return ApiResponse.success(
                res,
                'Posts fetched',
                result
            );

        } catch (error) {
            next(error);
        }

    }

    async delete(req, res, next) {

        try {

            await CommunityService.deletePost(
                req.user.id,
                req.user.role,
                req.params.id
            );

            return ApiResponse.success(
                res,
                'Post deleted'
            );

        } catch (error) {
            next(error);
        }

    }

}

module.exports =
    new CommunityController();