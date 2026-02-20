var studentModel = require('./studentModel');
var key = '123456789trytryrtyr';
var encryptor = require('simple-encryptor')(key);
 
module.exports.createStudentDBService = (studentDetails) => {
   return new Promise(function myFn(resolve, reject) {

       var studentModelData = new studentModel();
       studentModelData.user_id = studentDetails.user_id;
       studentModelData.firstname = studentDetails.firstname;
       studentModelData.lastname = studentDetails.lastname;
       studentModelData.email = studentDetails.email;
       studentModelData.password = studentDetails.password;
       var encrypted = encryptor.encrypt(studentDetails.password);
       studentModelData.password = encrypted;

       studentModelData.save(function resultHandle(error, result) {
           if (error) {
               reject(false);
           } else {
               resolve(true);
           }
       });
   });
}

module.exports.loginuserDBService = (studentDetails)=>
{
   // console.log(studentDetails);
   return new Promise(function myFn(resolve, reject)
   {
      studentModel.findOne({ email: studentDetails.email},function getresult(errorvalue, result)
      {
         // console.log(errorvalue);
         console.log(result);
         // console.log(result.user_password);
         if(errorvalue)
         {
            reject({status: false, msg: "Invaild Data"});
         }
         else
         {
            if(result)
            {
               var decrypted = encryptor.decrypt(result.get('password'));
               console.log(decrypted);
               // var decodedPassword = Buffer.from(decrypted, 'base64').toString('utf-8');

               // console.log(result.password);
               if(decrypted== studentDetails.password)
               {
                  resolve({status: true,msg: "Student Validated Successfully"});
               }
               else
               {
                  reject({status: false,msg: "Student Validated failed"});
               }
            }
            else
            {
               reject({status: false,msg: "Student Error Detailssss"});
            }
         }
      });
   });
}
