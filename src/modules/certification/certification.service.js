const prisma = require('../../config/db');
const ApiError = require('../../utils/ApiError');
const PaginationUtil =
    require('../../utils/pagination');

class CertificationService {

    async submitRequest(userId, data) {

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

        const existing =
            await prisma.certificationRequest.findFirst({
                where: {
                    vendorId: vendor.id,
                    status: 'PENDING'
                }
            });

        if (existing) {
            throw new ApiError(
                'Pending certification already exists',
                400
            );
        }

        const request =
            await prisma.certificationRequest.create({
                data: {
                    vendorId: vendor.id,
                    document: data.document,
                    status: 'PENDING'
                }
            });

        return request;

    }

    async getAllRequests(query) {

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

                prisma.certificationRequest.findMany({
                    skip,
                    take: limit,
                    include: {
                        vendor: true
                    },
                    orderBy: {
                        createdAt: 'desc'
                    }
                }),

                prisma.certificationRequest.count()

            ]);

        return PaginationUtil.formatResponse(
            page,
            limit,
            total,
            items
        );

    }

    async approveRequest(id, note) {

        const request =
            await prisma.certificationRequest.findUnique({
                where: { id }
            });

        if (!request) {
            throw new ApiError(
                'Certification request not found',
                404
            );
        }

        await prisma.$transaction(

            async (tx) => {

                await tx.certificationRequest.update({
                    where: { id },
                    data: {
                        status: 'APPROVED',
                        note
                    }
                });

                await tx.vendorProfile.update({
                    where: {
                        id: request.vendorId
                    },
                    data: {
                        certificationStatus: 'APPROVED'
                    }
                });

            }

        );

        return true;

    }

    async rejectRequest(id, note) {

        const request =
            await prisma.certificationRequest.findUnique({
                where: { id }
            });

        if (!request) {
            throw new ApiError(
                'Certification request not found',
                404
            );
        }

        return prisma.certificationRequest.update({
            where: { id },
            data: {
                status: 'REJECTED',
                note
            }
        });

    }

}

module.exports =
    new CertificationService();