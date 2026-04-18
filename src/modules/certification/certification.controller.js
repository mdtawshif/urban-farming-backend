const CertificationService =
    require('./certification.service');

const ApiResponse =
    require('../../utils/ApiResponse');

class CertificationController {

    async submit(req, res, next) {

        try {

            const request =
                await CertificationService.submitRequest(
                    req.user.id,
                    req.body
                );

            return ApiResponse.success(
                res,
                'Certification submitted',
                request,
                201
            );

        } catch (error) {
            next(error);
        }

    }

    async getAll(req, res, next) {

        try {

            const requests =
                await CertificationService.getAllRequests(
                    req.query
                );

            return ApiResponse.success(
                res,
                'Requests fetched',
                requests
            );

        } catch (error) {
            next(error);
        }

    }

    async approve(req, res, next) {

        try {

            await CertificationService.approveRequest(
                req.params.id,
                req.body.note
            );

            return ApiResponse.success(
                res,
                'Certification approved'
            );

        } catch (error) {
            next(error);
        }

    }

    async reject(req, res, next) {

        try {

            const request =
                await CertificationService.rejectRequest(
                    req.params.id,
                    req.body.note
                );

            return ApiResponse.success(
                res,
                'Certification rejected',
                request
            );

        } catch (error) {
            next(error);
        }

    }

}

module.exports =
    new CertificationController();