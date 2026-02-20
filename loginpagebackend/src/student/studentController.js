var studentService = require('./studentService');
 
var createStudentControllerFn = async (req, res) =>
{
    
    try
    {
    console.log(req.body);

    var status = await studentService.createStudentDBService(req.body);
    console.log(status);
 
    if (status) {
        res.send({ "status": true, "message": "Student created successfully" });
    } else {
        res.send({ "status": false, "message": "Error creating user" });
    }
}
catch(err)
{
    console.log(err);
}
}

var loginUserControllerFn = async (req, res) => {
    var result = null;
    console.log(req.body.username);
    try {
        result = await studentService.loginuserDBService(req.body);
        if (result.status) {
            res.send({ "status": true, "message": result.msg });
        } else {
            res.send({ "status": false, "message": result.msg });
        }
 
    } catch (error) {
        console.log(error);
        res.send({ "status": false, "message": error.msg });
    }
}
var userCheck=async(user,err)=>{
        if (err) {
            next(err)
          } else if (user) {
            next(new Error('User already exists!'))
          } else {
            req.flash('success_msg', 'You are registered and can now login')
            res.redirect('/users/login')
     }   
 }
module.exports = { createStudentControllerFn,loginUserControllerFn };
