const prisma = require('../../config/db');
const ApiError = require('../../utils/ApiError');
const PaginationUtil =
    require('../../utils/pagination');

class RentalService {

    async createRental(userId, data) {
        if (!data.location || !data.size) {
            throw new ApiError('Location and size are required', 400);
        }

        if (data.price <= 0) {
            throw new ApiError('Price must be positive', 400);
        }

        const vendor = await getVendor(userId);

        if (
            vendor.certificationStatus !==
            'APPROVED'
        ) {
            throw new ApiError(
                'Vendor not approved',
                403
            );
        }

        const rental =
            await prisma.rentalSpace.create({
                data: {
                    vendorId: vendor.id,
                    location: data.location,
                    size: data.size,
                    price: data.price,
                    availability: true
                }
            });

        return rental;

    }

    async getAllRentals(query) {

        const { page, limit, skip } =
            PaginationUtil.getPagination(query);

        const where = {};

        if (query.location) {

            where.location = {
                contains: query.location,
                mode: "insensitive"
            };

        }

        if (query.availability) {

            where.availability =
                query.availability === "true";

        }

        const sortBy =
            query.sortBy || "createdAt";

        const sortOrder =
            query.sortOrder === "asc"
                ? "asc"
                : "desc";

        const [items, total] =
            await Promise.all([

                prisma.rentalSpace.findMany({
                    where,
                    skip,
                    take: limit,

                    orderBy: {
                        [sortBy]: sortOrder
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

                prisma.rentalSpace.count({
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

    async getRentalById(id) {

        const rental =
            await prisma.rentalSpace.findUnique({
                where: { id },
                include: {
                    vendor: {
                        select: {
                            farmName: true,
                            farmLocation: true
                        }
                    }
                }
            });

        if (!rental) {
            throw new ApiError(
                'Rental space not found',
                404
            );
        }

        return rental;

    }

    async updateRental(
        userId,
        rentalId,
        data
    ) {

        const vendor = await getVendor(userId);

        const rental =
            await prisma.rentalSpace.findUnique({
                where: { id: rentalId }
            });

        if (!rental) {
            throw new ApiError(
                'Rental space not found',
                404
            );
        }

        if (
            rental.vendorId !==
            vendor.id
        ) {
            throw new ApiError(
                'Unauthorized',
                403
            );
        }

        return prisma.rentalSpace.update({
            where: { id: rentalId },
            data
        });

    }

    async toggleAvailability(
        userId,
        rentalId
    ) {

        const vendor = await getVendor(userId);

        const rental =
            await prisma.rentalSpace.findUnique({
                where: { id: rentalId }
            });

        if (!rental) {
            throw new ApiError(
                'Rental space not found',
                404
            );
        }

        if (
            rental.vendorId !==
            vendor.id
        ) {
            throw new ApiError(
                'Unauthorized',
                403
            );
        }

        return prisma.rentalSpace.update({
            where: { id: rentalId },
            data: {
                availability:
                    !rental.availability
            }
        });

    }

}

module.exports =
    new RentalService();