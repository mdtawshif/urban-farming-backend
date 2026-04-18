const express = require('express');

const UserController =
  require('./user.controller');

const AuthMiddleware =
  require('../../middlewares/auth.middleware');

const RoleMiddleware =
  require('../../middlewares/role.middleware');

const router = express.Router();

router.get(
  '/me',
  AuthMiddleware.authenticate,
  UserController.getMe.bind(
    UserController
  )
);

router.patch(
  '/me',
  AuthMiddleware.authenticate,
  UserController.updateProfile.bind(
    UserController
  )
);

router.get(
  '/',
  AuthMiddleware.authenticate,
  RoleMiddleware.authorize(['ADMIN']),
  UserController.getAll.bind(
    UserController
  )
);

router.get(
  '/:id',
  AuthMiddleware.authenticate,
  RoleMiddleware.authorize(['ADMIN']),
  UserController.getById.bind(
    UserController
  )
);

router.patch(
  '/:id/status',
  AuthMiddleware.authenticate,
  RoleMiddleware.authorize(['ADMIN']),
  UserController.updateStatus.bind(
    UserController
  )
);

module.exports = router;