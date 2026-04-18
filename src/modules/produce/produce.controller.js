const ProduceService =
  require('./produce.service');

const ApiResponse =
  require('../../utils/ApiResponse');

class ProduceController {

  async create(req, res, next) {

    try {

      const produce =
        await ProduceService.createProduce(
          req.user.id,
          req.body
        );

      return ApiResponse.success(
        res,
        'Produce created',
        produce,
        201
      );

    } catch (error) {
      next(error);
    }

  }

  async getAll(req, res, next) {

    try {

      const result =
        await ProduceService.getAllProduce(
          req.query
        );

      return ApiResponse.success(
        res,
        'Produce list fetched',
        result
      );

    } catch (error) {
      next(error);
    }

  }

  async getById(req, res, next) {

    try {

      const produce =
        await ProduceService.getProduceById(
          req.params.id
        );

      return ApiResponse.success(
        res,
        'Produce fetched',
        produce
      );

    } catch (error) {
      next(error);
    }

  }

  async update(req, res, next) {

    try {

      const produce =
        await ProduceService.updateProduce(
          req.user.id,
          req.params.id,
          req.body
        );

      return ApiResponse.success(
        res,
        'Produce updated',
        produce
      );

    } catch (error) {
      next(error);
    }

  }

  async delete(req, res, next) {

    try {

      await ProduceService.deleteProduce(
        req.user.id,
        req.params.id
      );

      return ApiResponse.success(
        res,
        'Produce deleted'
      );

    } catch (error) {
      next(error);
    }

  }

}

module.exports =
  new ProduceController();