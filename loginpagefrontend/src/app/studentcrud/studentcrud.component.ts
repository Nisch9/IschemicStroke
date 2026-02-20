import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
 
@Component({
  selector: 'app-studentcrud',
  templateUrl: './studentcrud.component.html',
  styleUrls: ['./studentcrud.component.scss']
})
export class StudentcrudComponent
{
 
 
  StudentArray : any[] = [];
  currentStudentID = "";
 
  name: string ="";
  address: string ="";
  phone: string ="";
  classify: string ="";
  
  constructor(private http: HttpClient )
  {
    this.getAllStudent();
  }
  getAllStudent() {
 
    this.http.get("http://localhost:9992/user/getAll")
    .subscribe((resultData: any)=>
    {
      
        console.log(resultData);
        this.StudentArray = resultData.data;
    });
 
 
  }
 
  setUpdate(data: any)
  {
   this.name = data.name;
   this.address = data.address;
   this.phone = data.phone;
   this.classify=data.classify;
 
   this.currentStudentID = data._id;
  
  }
 
  UpdateRecords()
  {
    let bodyData = {
      "name" : this.name,
      "address" : this.address,
      "phone" : this.phone,
      "classify":this.classify,
    };
    
    this.http.patch("http://localhost:9992/user/update"+ "/"+this.currentStudentID,bodyData).subscribe((resultData: any)=>
    {
        console.log(resultData);
        alert("Student Updateddd")
        this.getAllStudent();
      
    });
  }
  
  setDelete(data: any) {
    this.http.delete("http://localhost:9992/user/delete"+ "/"+ data._id).subscribe((resultData: any)=>
    {
        console.log(resultData);
        alert("Student Deletedddd")
        this.getAllStudent();
  
    });
  }
  save()
  {
    if(this.currentStudentID == '')
    {
        this.register();
    }
      else
      {
       this.UpdateRecords();
      }      
 
  }
 
register()
  {
 
    let bodyData = {
      "name" : this.name,
      "address" : this.address,
      "phone" : this.phone,
      "classify":this.classify,
  };
    this.http.post("http://localhost:9992/user/create",bodyData).subscribe((resultData: any)=>
    {
        console.log(resultData);
        alert("Student Registered Successfully")
         this.getAllStudent();
        this.getAllStudent();
    });
  }
}
