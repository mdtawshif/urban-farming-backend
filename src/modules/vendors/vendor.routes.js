const express = require('express');

const VendorController =
  require('./vendor.controller');

const AuthMiddleware =
  require('../../middlewares/auth.middleware');

const RoleMiddleware =
  require('../../middlewares/role.middleware');

const router = express.Router();

router.post(
  '/',
  AuthMiddleware.authenticate,
  RoleMiddleware.authorize(['VENDOR']),
  VendorController.create.bind(
    VendorController
  )
);

router.get(
  '/',
  AuthMiddleware.authenticate,
  VendorController.getAll.bind(
    VendorController
  )
);

router.get(
  '/:id',
  AuthMiddleware.authenticate,
  VendorController.getById.bind(
    VendorController
  )
);

router.patch(
  '/:id',
  AuthMiddleware.authenticate,
  VendorController.update.bind(
    VendorController
  )
);

router.patch(
  '/:id/approve',
  AuthMiddleware.authenticate,
  RoleMiddleware.authorize(['ADMIN']),
  VendorController.approve.bind(
    VendorController
  )
);

module.exports = router;