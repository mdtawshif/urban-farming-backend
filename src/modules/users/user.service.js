const prisma = require('../../config/db');
const ApiError = require('../../utils/ApiError');
const PaginationUtil =
    require('../../utils/pagination');
class UserService {

    async getMe(userId) {

        const user =
            await prisma.user.findUnique({
                where: { id: userId },
                select: {
                    id: true,
                    name: true,
                    email: true,
                    role: true,
                    status: true,
                    createdAt: true
                }
            });

        if (!user) {
            throw new ApiError(
                'User not found',
                404
            );
        }

        return user;

    }

    async updateProfile(userId, data) {

        const user =
            await prisma.user.findUnique({
                where: { id: userId }
            });

        if (!user) {
            throw new ApiError(
                'User not found',
                404
            );
        }

        return prisma.user.update({
            where: { id: userId },
            data: {
                name: data.name ?? user.name
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                status: true
            }
        });

    }

    async getAllUsers(query) {

        const { page, limit, skip } =
            PaginationUtil.getPagination(query);

        const where = {};

        if (query.search) {

            where.OR = [

                {
                    name: {
                        contains: query.search,
                        mode: 'insensitive'
                    }
                },

                {
                    email: {
                        contains: query.search,
                        mode: 'insensitive'
                    }
                }

            ];

        }

        if (query.role) {
            where.role = query.role;
        }

        if (query.status) {
            where.status = query.status;
        }

        const [items, total] =
            await Promise.all([

                prisma.user.findMany({
                    where,
                    skip,
                    take: limit,

                    select: {
                        id: true,
                        name: true,
                        email: true,
                        role: true,
                        status: true,
                        createdAt: true
                    },

                    orderBy: {
                        createdAt: 'desc'
                    }
                }),

                prisma.user.count({
                    where
                })

            ]);

        return PaginationUtil.formatResponse(
            page,
            limit,
            total,
            items
        );

    }

    async getUserById(id) {

        const user =
            await prisma.user.findUnique({
                where: { id },
                select: {
                    id: true,
                    name: true,
                    email: true,
                    role: true,
                    status: true,
                    createdAt: true
                }
            });

        if (!user) {
            throw new ApiError(
                'User not found',
                404
            );
        }

        return user;

    }

    async updateUserStatus(id, status) {

        const allowedStatuses = [
            'ACTIVE',
            'INACTIVE',
            'SUSPENDED'
        ];

        if (
            !allowedStatuses.includes(status)
        ) {
            throw new ApiError(
                'Invalid status value',
                400
            );
        }

        const user =
            await prisma.user.findUnique({
                where: { id }
            });

        if (!user) {
            throw new ApiError(
                'User not found',
                404
            );
        }

        return prisma.user.update({
            where: { id },
            data: { status },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                status: true
            }
        });

    }

}

module.exports =
    new UserService();