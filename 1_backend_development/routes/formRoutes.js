const { Router } = require('express');
const FormulirController = require('../controllers/formController');

const router = Router();

router.get('/formulir', FormulirController.getAll);
router.post('/formulir', FormulirController.save);

module.exports = router;