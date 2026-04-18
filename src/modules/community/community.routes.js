const express = require('express');

const CommunityController =
    require('./community.controller');

const AuthMiddleware =
    require('../../middlewares/auth.middleware');

const router = express.Router();

router.post(
    '/',
    AuthMiddleware.authenticate,
    CommunityController.create.bind(
        CommunityController
    )
);

router.get(
    '/',
    CommunityController.getAll.bind(
        CommunityController
    )
);

router.delete(
    '/:id',
    AuthMiddleware.authenticate,
    CommunityController.delete.bind(
        CommunityController
    )
);

module.exports = router;