const prisma = require('../../config/db');
const ApiError = require('../../utils/ApiError');
const PaginationUtil =
    require('../../utils/pagination');

class CommunityService {

    async createPost(userId, data) {

        const post =
            await prisma.communityPost.create({
                data: {
                    userId,
                    title: data.title,
                    postContent: data.content
                }
            });

        return post;

    }

    async getAllPosts(query) {

        const {
            page,
            limit,
            skip
        } =
            PaginationUtil.getPagination(
                query
            );

        const [items, total] =
            await Promise.all([

                prisma.communityPost.findMany({
                    skip,
                    take: limit,
                    include: {
                        user: true
                    },
                    orderBy: {
                        postDate: 'desc'
                    }
                }),

                prisma.communityPost.count()

            ]);

        return PaginationUtil.formatResponse(
            page,
            limit,
            total,
            items
        );

    }

    async deletePost(userId, role, postId) {

        const post =
            await prisma.communityPost.findUnique({
                where: { id: postId }
            });

        if (!post) {
            throw new ApiError(
                'Post not found',
                404
            );
        }

        if (
            post.userId !== userId &&
            role !== 'ADMIN'
        ) {
            throw new ApiError(
                'Unauthorized',
                403
            );
        }

        await prisma.communityPost.delete({
            where: { id: postId }
        });

        return true;

    }

}

module.exports =
    new CommunityService();