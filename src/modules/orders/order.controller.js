const OrderService =
    require('./order.service');

const ApiResponse =
    require('../../utils/ApiResponse');

class OrderController {

    async create(req, res, next) {

        try {

            const order =
                await OrderService.createOrder(
                    req.user.id,
                    req.body
                );

            return ApiResponse.success(
                res,
                'Order created',
                order,
                201
            );

        } catch (error) {
            next(error);
        }

    }

    async getCustomerOrders(
        req,
        res,
        next
    ) {

        try {

            const orders =
                await OrderService.getCustomerOrders(
                    req.user.id
                );

            return ApiResponse.success(
                res,
                'Customer orders fetched',
                orders
            );

        } catch (error) {
            next(error);
        }

    }

    async getVendorOrders(
        req,
        res,
        next
    ) {

        try {

            const orders =
                await OrderService.getVendorOrders(
                    req.user.id
                );

            return ApiResponse.success(
                res,
                'Vendor orders fetched',
                orders
            );

        } catch (error) {
            next(error);
        }

    }

    async getAll(req, res, next) {

        try {

            const orders =
                await OrderService.getAllOrders(req.query);

            return ApiResponse.success(
                res,
                'All orders fetched',
                orders
            );

        } catch (error) {
            next(error);
        }

    }

    async updateStatus(
        req,
        res,
        next
    ) {

        try {

            const order =
                await OrderService.updateOrderStatus(
                    req.user.id,
                    req.params.id,
                    req.body.status
                );

            return ApiResponse.success(
                res,
                'Order status updated',
                order
            );

        } catch (error) {
            next(error);
        }

    }

}

module.exports =
    new OrderController();