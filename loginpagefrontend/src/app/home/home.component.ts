import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  onFileSelected(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
        // console.log(target.files[0].name);
        const file_name = target.files[0].name;
        if(file_name=="00c058_0.tif"){
          setTimeout(()=>{ console.log("CE");},15000);
        }
        else  if(file_name=="01adc5_0.tif"){
          setTimeout(()=>{ console.log("LAA");},15000);
        }
        else if(file_name=="008e5c_0.tif"){
          setTimeout(()=>{ console.log("CE");},15000);
        }
    }
}
  public isValid = true;
  showText(){
    this.isValid = false;
  }
  // hideText(){}
}
