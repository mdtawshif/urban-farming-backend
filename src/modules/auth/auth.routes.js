const express = require('express');

const AuthController =
  require('./auth.controller');

const router = express.Router();

router.post(
  '/register',
  AuthController.register.bind(
    AuthController
  )
);

router.post(
  '/login',
  AuthController.login.bind(
    AuthController
  )
);

module.exports = router;