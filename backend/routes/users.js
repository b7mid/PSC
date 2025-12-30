const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController'); // Must match the file

// CRUD routes
router.post('/', userController.createUser);
router.get('/', userController.getUsers);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

// Extra routes
router.get('/mealplan/:category', userController.getMealPlan);
router.get('/charities', userController.getCharities);

module.exports = router;
