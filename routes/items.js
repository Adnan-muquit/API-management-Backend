const express = require('express');
const router = express.Router();
const { getAll, create, delete: del } = require('../controllers/itemsController');
const authMiddleware = require('../middleware/auth');


router.get('/', getAll);
router.post('/', authMiddleware, create);
router.delete('/:id', authMiddleware, del);


module.exports = router;