const prisma = require('../../config/db');
const ApiError = require('../../utils/ApiError');
const PaginationUtil =
    require('../../utils/pagination');

class ProduceService {

    async createProduce(userId, data) {

        if (!data.name || !data.price) {
            throw new ApiError('Name and price are required', 400);
        }

        if (data.price <= 0) {
            throw new ApiError('Price must be positive', 400);
        }

        if (data.availableQuantity < 0) {
            throw new ApiError('Quantity cannot be negative', 400);
        }

        const vendor = await getVendor(userId);

        if (
            vendor.certificationStatus !==
            'APPROVED'
        ) {
            throw new ApiError(
                'Vendor not approved yet',
                403
            );
        }

        const produce =
            await prisma.produce.create({
                data: {
                    vendorId: vendor.id,
                    name: data.name,
                    description: data.description,
                    price: data.price,
                    category: data.category,
                    certificationStatus: 'PENDING',
                    availableQuantity:
                        data.availableQuantity
                }
            });

        return produce;

    }

    async getAllProduce(query) {

        const {
            page,
            limit,
            skip
        } =
            PaginationUtil.getPagination(
                query
            );

        const {
            search,
            category,
            minPrice,
            maxPrice,
            sortBy,
            sortOrder
        } = query;

        const where = {};

        if (search) {
            where.name = {
                contains: search,
                mode: "insensitive"
            };
        }

        if (category) {
            where.category = {
                equals: category,
                mode: "insensitive"
            };
        }

        if (minPrice || maxPrice) {

            where.price = {};

            if (minPrice) {
                where.price.gte =
                    Number(minPrice);
            }

            if (maxPrice) {
                where.price.lte =
                    Number(maxPrice);
            }

        }

        const orderField =
            sortBy || "createdAt";

        const orderDirection =
            sortOrder === "asc"
                ? "asc"
                : "desc";

        const [items, total] =
            await Promise.all([

                prisma.produce.findMany({
                    where,
                    skip,
                    take: limit,

                    orderBy: {
                        [orderField]:
                            orderDirection
                    },

                    include: {
                        vendor: {
                            select: {
                                farmName: true,
                                farmLocation: true
                            }
                        }
                    }

                }),

                prisma.produce.count({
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

    async getProduceById(id) {

        const produce =
            await prisma.produce.findUnique({
                where: { id: id },
                include: {
                    vendor: true
                }
            });

        if (!produce) {
            throw new ApiError(
                'Produce not found',
                404
            );
        }

        return produce;

    }

    async updateProduce(
        userId,
        produceId,
        data
    ) {

        const vendor = await getVendor(userId);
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
            produce.vendorId !==
            vendor.id
        ) {
            throw new ApiError(
                'Unauthorized',
                403
            );
        }

        const updateData = {};

        if (data.name !== undefined)
            updateData.name = data.name;

        if (data.description !== undefined)
            updateData.description = data.description;

        if (data.price !== undefined)
            updateData.price = data.price;

        if (data.category !== undefined)
            updateData.category = data.category;

        if (data.availableQuantity !== undefined)
            updateData.availableQuantity = data.availableQuantity;

        return prisma.produce.update({
            where: { id: produceId },
            data: updateData
        });

    }

    async deleteProduce(
        userId,
        produceId
    ) {

        const vendor = await getVendor(userId);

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
            produce.vendorId !==
            vendor.id
        ) {
            throw new ApiError(
                'Unauthorized',
                403
            );
        }

        await prisma.produce.delete({
            where: {
                id: produceId
            }
        });

        return true;

    }

}

module.exports =
    new ProduceService();