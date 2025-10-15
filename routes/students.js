// Instanciamos a express.js
const express = require('express');

// Instanciamos al manejador de rutas de express
const router = express.Router();

// Importamos los controladores
const controller = require('../controllers/studentController');

// Diseñaremos cómo haremos nuestros endpoints
// .delete, .get, .post
router.post('/registerStudent',         controller.createStudent);
router.get('/getAllStudents',           controller.getAllStudents);
router.get('/getStudentByID',           controller.getStudentByID);
router.get('/getStudentByName',         controller.getStudentByName)
router.put('/updateStudent',            controller.updateStudent);
router.post('/courses',                 controller.changeCourses);
router.delete('/deleteStudentByID',     controller.softDeleteStudent);
router.get('/restoreStudentByID',       controller.restoreStudent);

// Exportamos nuestro router
module.exports = router;