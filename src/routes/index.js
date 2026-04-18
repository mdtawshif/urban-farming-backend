const express = require('express');

const authRoutes =
    require('../modules/auth/auth.routes');
const vendorRoutes =
    require('../modules/vendors/vendor.routes');
const produceRoutes =
    require('../modules/produce/produce.routes');
const rentalRoutes =
    require('../modules/rental/rental.routes');
const orderRoutes =
    require('../modules/orders/order.routes');
const communityRoutes =
    require('../modules/community/community.routes');
const userRoutes =
    require('../modules/users/user.routes');
const certificationRoutes =
    require('../modules/certification/certification.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/vendors', vendorRoutes);
router.use('/produce', produceRoutes);
router.use('/rental', rentalRoutes);
router.use('/orders', orderRoutes);
router.use('/community', communityRoutes);
router.use('/users', userRoutes);
router.use('/certifications', certificationRoutes);

router.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Urban Farming API Running'
    });
});

module.exports = router;