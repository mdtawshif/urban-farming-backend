const express = require('express');

const OrderController =
    require('./order.controller');

const AuthMiddleware =
    require('../../middlewares/auth.middleware');

const RoleMiddleware =
    require('../../middlewares/role.middleware');

const router = express.Router();

router.post(
    '/',
    AuthMiddleware.authenticate,
    RoleMiddleware.authorize(['CUSTOMER']),
    OrderController.create.bind(
        OrderController
    )
);

router.get(
    '/customer',
    AuthMiddleware.authenticate,
    RoleMiddleware.authorize(['CUSTOMER']),
    OrderController.getCustomerOrders.bind(
        OrderController
    )
);

router.get(
    '/vendor',
    AuthMiddleware.authenticate,
    RoleMiddleware.authorize(['VENDOR']),
    OrderController.getVendorOrders.bind(
        OrderController
    )
);

router.get(
    '/',
    AuthMiddleware.authenticate,
    RoleMiddleware.authorize(['ADMIN']),
    OrderController.getAll.bind(
        OrderController
    )
);

router.patch(
    '/:id/status',
    AuthMiddleware.authenticate,
    RoleMiddleware.authorize(['VENDOR']),
    OrderController.updateStatus.bind(
        OrderController
    )
);

module.exports = router;