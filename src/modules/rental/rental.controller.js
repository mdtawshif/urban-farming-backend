const RentalService =
  require('./rental.service');

const ApiResponse =
  require('../../utils/ApiResponse');

class RentalController {

  async create(req, res, next) {

    try {

      const rental =
        await RentalService.createRental(
          req.user.id,
          req.body
        );

      return ApiResponse.success(
        res,
        'Rental space created',
        rental,
        201
      );

    } catch (error) {
      next(error);
    }

  }

  async getAll(req, res, next) {

    try {

      const result =
        await RentalService.getAllRentals(
          req.query
        );

      return ApiResponse.success(
        res,
        'Rental spaces fetched',
        result
      );

    } catch (error) {
      next(error);
    }

  }

  async getById(req, res, next) {

    try {

      const rental =
        await RentalService.getRentalById(
          req.params.id
        );

      return ApiResponse.success(
        res,
        'Rental space fetched',
        rental
      );

    } catch (error) {
      next(error);
    }

  }

  async update(req, res, next) {

    try {

      const rental =
        await RentalService.updateRental(
          req.user.id,
          req.params.id,
          req.body
        );

      return ApiResponse.success(
        res,
        'Rental updated',
        rental
      );

    } catch (error) {
      next(error);
    }

  }

  async toggle(req, res, next) {

    try {

      const rental =
        await RentalService.toggleAvailability(
          req.user.id,
          req.params.id
        );

      return ApiResponse.success(
        res,
        'Availability updated',
        rental
      );

    } catch (error) {
      next(error);
    }

  }

}

module.exports =
  new RentalController();