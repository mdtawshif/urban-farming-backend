const VendorService =
    require('./vendor.service');

const ApiResponse =
    require('../../utils/ApiResponse');

class VendorController {

    async create(req, res, next) {

        try {

            const vendor =
                await VendorService.createVendor(
                    req.user.id,
                    req.body
                );

            return ApiResponse.success(
                res,
                'Vendor profile created',
                vendor,
                201
            );

        } catch (error) {
            next(error);
        }

    }

    async getAll(req, res, next) {

        try {

            const vendors =
                await VendorService.getAllVendors();

            return ApiResponse.success(
                res,
                'Vendor list fetched',
                vendors
            );

        } catch (error) {
            next(error);
        }

    }

    async getById(req, res, next) {

        try {

            const vendor =
                await VendorService.getVendorById(
                    req.params.id
                );

            return ApiResponse.success(
                res,
                'Vendor fetched',
                vendor
            );

        } catch (error) {
            next(error);
        }

    }

    async update(req, res, next) {

        try {

            const vendor =
                await VendorService.updateVendor(
                    req.user.id,
                    req.params.id,
                    req.body
                );

            return ApiResponse.success(
                res,
                'Vendor updated',
                vendor
            );

        } catch (error) {
            next(error);
        }

    }

    async approve(req, res, next) {

        try {

            const vendor =
                await VendorService.approveVendor(
                    req.params.id
                );

            return ApiResponse.success(
                res,
                'Vendor approved',
                vendor
            );

        } catch (error) {
            next(error);
        }

    }

}

module.exports = new VendorController();