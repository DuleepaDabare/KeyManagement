const express = require('express');
const router = express.Router();
const model = require('../Model/KeyModel');
const controller = require('../Controller/KeyController');

//Get all Keys
router.get('/', controller.getAllKeys);

//Get Key by ID
router.get('/:id', controller.getKeyById);

//Create Key
router.post('/', controller.createKey);

//Update Key
router.put('/:id', controller.updateKey);

//Delete Key
router.delete('/:id', controller.deleteKey);

module.exports = router;
