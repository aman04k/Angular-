import { Component } from '@angular/core';

@Component({
  selector: 'app-data-binding',
  imports: [],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding {
   
  courseName: string = 'Angular2.0';
  Aman: number = 1;
  CurrentDate: Date = new Date();
  
  constructor() {
    console.log(this.courseName)
     this.courseName = "React js";
    console.log(this.courseName)

    this.Aman = 2;
    console.log(this.Aman)

    this.Aman = 9118531212

    console.log(this.Aman)

    console.log(this.CurrentDate)


    setTimeout(() => {
      this.courseName = "Aman Kumar Gupta";
    }, 3000);
     
    }

}
