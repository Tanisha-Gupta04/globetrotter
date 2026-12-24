const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.use(adminController.requireAdmin);

router.get('/stats', adminController.getDashboardStats);
router.patch('/users/:id/role', adminController.updateUserRole);
router.delete('/users/:id', adminController.deleteUser);

module.exports = router;
