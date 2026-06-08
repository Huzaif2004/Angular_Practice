import { Component } from '@angular/core';

@Component({
  selector: 'app-eventbinding',
  imports: [],
  templateUrl: './eventbinding.html',
  styleUrl: './eventbinding.css',
})
export class Eventbinding {
   msg:string=""
   OnClick():void{
     this.msg="Hello Everyone, Good Evening"
   }
   count:number=0;
   increment():void{
    this.count+=1;
   }
   decrement():void{
     this.count=-1;
   }

}
