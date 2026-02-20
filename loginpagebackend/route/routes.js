var express = require('express');
 
var studentController = require('../src/student/studentController');
var userController = require('../src/user/userController');

const router = express.Router();
//patient entry
router.route('/user/getAll').get(userController.getDataConntrollerfn);
router.route('/user/create').post(userController.createUserControllerFn);
router.route('/user/update/:id').patch(userController.updateUserController);
router.route('/user/delete/:id').delete(userController.deleteUserController);

//login
router.route('/student/login').post(studentController.loginUserControllerFn);

//register
router.route('/student/create').post(studentController.createStudentControllerFn);
 
 
module.exports = router;