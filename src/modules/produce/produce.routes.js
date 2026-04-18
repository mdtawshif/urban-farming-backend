const express = require('express');

const ProduceController =
  require('./produce.controller');

const AuthMiddleware =
  require('../../middlewares/auth.middleware');

const RoleMiddleware =
  require('../../middlewares/role.middleware');

const router = express.Router();

router.post(
  '/',
  AuthMiddleware.authenticate,
  RoleMiddleware.authorize(['VENDOR']),
  ProduceController.create.bind(
    ProduceController
  )
);

router.get(
  '/',
  ProduceController.getAll.bind(
    ProduceController
  )
);

router.get(
  '/:id',
  ProduceController.getById.bind(
    ProduceController
  )
);

router.patch(
  '/:id',
  AuthMiddleware.authenticate,
  RoleMiddleware.authorize(['VENDOR']),
  ProduceController.update.bind(
    ProduceController
  )
);

router.delete(
  '/:id',
  AuthMiddleware.authenticate,
  RoleMiddleware.authorize(['VENDOR']),
  ProduceController.delete.bind(
    ProduceController
  )
);

module.exports = router;