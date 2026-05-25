const express = require("express");
const router = express.Router(); 

const testDao = require("../dao/test.dao");

// LOGIN
router.post('/login', testDao.login);

// REGISTRO
router.post('/register', testDao.register);

// LISTAS
router.get('/', testDao.getAll);
router.get('/perdidas', testDao.getLosses);
router.get('/encontradas', testDao.getFound);

// BUSCAR
router.get('/search', testDao.search);

// DETALLE
router.get('/:id', testDao.getById);
router.get('/:id/Found', testDao.getByIdFound);
router.get('/:id/losses', testDao.getByIdLosses);

// CREAR
router.post('/', testDao.create);
router.post('/etl', testDao.etl);

//DELETE
router.delete('/deleteFound', testDao.deleteFound);

module.exports = router;