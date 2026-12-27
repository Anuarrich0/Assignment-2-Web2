const router = require('express').Router();
const controller = require('../controllers/products.controller');
const { validateProduct } = require('../models/products.model');
const validate = require('../middleware/validate')(validateProduct);
const reject = require('../middleware/methodNotAllowed');

router.route('/')
    .head(reject('GET, POST'))
    .get(controller.list)
    .post(validate, controller.create)
    .all(reject('GET, POST'));

router.route('/:id')
    .head(reject('GET, PUT, PATCH, DELETE'))
    .get(controller.get)
    .put(validate, controller.update)
    .patch(validate, controller.update)
    .delete(controller.remove)
    .all(reject('GET, PUT, PATCH, DELETE'));

module.exports = router;
