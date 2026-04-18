const prisma = require('../../config/db');
const ApiError = require('../../utils/ApiError');
const PaginationUtil =
    require('../../utils/pagination');

class OrderService {

    async createOrder(userId, data) {

        const { produceId, quantity } = data;

        const produce =
            await prisma.produce.findUnique({
                where: { id: produceId }
            });

        if (!produce) {
            throw new ApiError(
                'Produce not found',
                404
            );
        }

        if (
            produce.availableQuantity <
            quantity
        ) {
            throw new ApiError(
                'Insufficient quantity',
                400
            );
        }

        const vendorId =
            produce.vendorId;

        const order =
            await prisma.$transaction(
                async (tx) => {

                    await tx.produce.update({
                        where: { id: produceId },
                        data: {
                            availableQuantity:
                                produce.availableQuantity -
                                quantity
                        }
                    });

                    return tx.order.create({
                        data: {
                            userId,
                            produceId,
                            vendorId,
                            status: 'PENDING'
                        }
                    });

                }
            );

        return order;

    }

    async getCustomerOrders(userId) {

        return prisma.order.findMany({
            where: { userId },
            include: {
                produce: true
            }
        });

    }

    async getVendorOrders(userId) {

        const vendor =
            await prisma.vendorProfile.findUnique({
                where: { userId }
            });

        if (!vendor) {
            throw new ApiError(
                'Vendor profile not found',
                404
            );
        }

        return prisma.order.findMany({
            where: {
                vendorId: vendor.id
            },
            include: {
                produce: true,
                user: true
            }
        });

    }

    async getAllOrders(query) {
        const { page, limit, skip } =
            PaginationUtil.getPagination(query);

        const where = {};

        if (query.status) {
            where.status = query.status;
        }

        const [items, total] =
            await Promise.all([

                prisma.order.findMany({
                    where,
                    skip,
                    take: limit,

                    include: {
                        produce: true,
                        user: true
                    },

                    orderBy: {
                        createdAt: 'desc'
                    }
                }),

                prisma.order.count({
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

    async updateOrderStatus(
        userId,
        orderId,
        status
    ) {

        const vendor =
            await prisma.vendorProfile.findUnique({
                where: { userId }
            });

        if (!vendor) {
            throw new ApiError(
                'Vendor profile not found',
                404
            );
        }

        const order =
            await prisma.order.findUnique({
                where: { id: orderId }
            });

        if (!order) {
            throw new ApiError(
                'Order not found',
                404
            );
        }

        if (
            order.vendorId !==
            vendor.id
        ) {
            throw new ApiError(
                'Unauthorized',
                403
            );
        }

        return prisma.order.update({
            where: { id: orderId },
            data: { status }
        });

    }

}

module.exports =
    new OrderService();