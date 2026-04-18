const express = require('express');

const CertificationController =
    require('./certification.controller');

const AuthMiddleware =
    require('../../middlewares/auth.middleware');

const RoleMiddleware =
    require('../../middlewares/role.middleware');

const router = express.Router();

router.post(
    '/',
    AuthMiddleware.authenticate,
    RoleMiddleware.authorize(['VENDOR']),
    CertificationController.submit.bind(
        CertificationController
    )
);

router.get(
    '/',
    AuthMiddleware.authenticate,
    RoleMiddleware.authorize(['ADMIN']),
    CertificationController.getAll.bind(
        CertificationController
    )
);

router.patch(
    '/:id/approve',
    AuthMiddleware.authenticate,
    RoleMiddleware.authorize(['ADMIN']),
    CertificationController.approve.bind(
        CertificationController
    )
);

router.patch(
    '/:id/reject',
    AuthMiddleware.authenticate,
    RoleMiddleware.authorize(['ADMIN']),
    CertificationController.reject.bind(
        CertificationController
    )
);

module.exports = router;