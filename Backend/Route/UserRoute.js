const express = require('express');
const router = express.Router();
const model = require('../Model/UserModel');
const controller = require('../Controller/UserController');

//Get all Users
router.get('/',controller.getAllUsers);

//Get User by ID
router.get('/:id', controller.getUserById);

//Create User
router.post('/', controller.createUser);

//Update User
router.put('/:id', controller.updateUser);

//Delete User
router.delete('/:id', controller.deleteUser);

module.exports = router;