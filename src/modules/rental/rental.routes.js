const express = require('express');

const RentalController =
  require('./rental.controller');

const AuthMiddleware =
  require('../../middlewares/auth.middleware');

const RoleMiddleware =
  require('../../middlewares/role.middleware');

const router = express.Router();

router.post(
  '/',
  AuthMiddleware.authenticate,
  RoleMiddleware.authorize(['VENDOR']),
  RentalController.create.bind(
    RentalController
  )
);

router.get(
  '/',
  RentalController.getAll.bind(
    RentalController
  )
);

router.get(
  '/:id',
  RentalController.getById.bind(
    RentalController
  )
);

router.patch(
  '/:id',
  AuthMiddleware.authenticate,
  RoleMiddleware.authorize(['VENDOR']),
  RentalController.update.bind(
    RentalController
  )
);

router.patch(
  '/:id/toggle',
  AuthMiddleware.authenticate,
  RoleMiddleware.authorize(['VENDOR']),
  RentalController.toggle.bind(
    RentalController
  )
);

module.exports = router;