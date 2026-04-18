const prisma = require('../../config/db');
const ApiError = require('../../utils/ApiError');
const PaginationUtil =
    require('../../utils/pagination');

class VendorService {

    async createVendor(userId, data) {

        const existingVendor =
            await prisma.vendorProfile.findUnique({
                where: { userId }
            });

        if (existingVendor) {
            throw new ApiError(
                'Vendor profile already exists',
                400
            );
        }

        const vendor =
            await prisma.vendorProfile.create({
                data: {
                    userId,
                    farmName: data.farmName,
                    farmLocation: data.farmLocation,
                    certificationStatus: 'PENDING'
                }
            });

        return vendor;
    }

    async getAllVendors() {
        const { page, limit, skip } =
            PaginationUtil.getPagination(query);

        const where = {};

        if (query.location) {

            where.farmLocation = {
                contains: query.location,
                mode: 'insensitive'
            };

        }

        if (query.certificationStatus) {

            where.certificationStatus =
                query.certificationStatus;

        }

        const [items, total] =
            await Promise.all([

                prisma.vendorProfile.findMany({
                    where,
                    skip,
                    take: limit,

                    include: {
                        user: true
                    },

                    orderBy: {
                        createdAt: 'desc'
                    }
                }),

                prisma.vendorProfile.count({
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

    async getVendorById(id) {

        const vendor =
            await prisma.vendorProfile.findUnique({
                where: { id: id },
                include: {
                    user: true
                }
            });

        if (!vendor) {
            throw new ApiError(
                'Vendor not found',
                404
            );
        }

        return vendor;

    }

    async updateVendor(userId, id, data) {

        const vendor = await prisma.vendorProfile.findUnique({
            where: { id: id }
        });

        if (!vendor) {
            throw new ApiError(
                'Vendor not found',
                404
            );
        }
        if (vendor.userId !== userId) {
            throw new ApiError('Unauthorized', 403);
        }

        const updateData = {
            farmName: data.farmName,
            farmLocation: data.farmLocation
        };

        updateData.certificationStatus = 'PENDING';

        return prisma.vendorProfile.update({
            where: { id: id },
            data: updateData
        });

    }

    async approveVendor(id) {

        const vendor =
            await prisma.vendorProfile.findUnique({
                where: { id }
            });

        if (!vendor) {
            throw new ApiError(
                'Vendor not found',
                404
            );
        }
        if (vendor.certificationStatus === 'APPROVED') {
            throw new ApiError('Already approved', 400);
        }
        return prisma.vendorProfile.update({
            where: { id },
            data: {
                certificationStatus: 'APPROVED'
            }
        });

    }

}

module.exports = new VendorService();