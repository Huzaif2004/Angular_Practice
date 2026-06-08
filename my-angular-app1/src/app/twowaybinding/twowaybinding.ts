import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-twowaybinding',
  imports: [FormsModule],
  templateUrl: './twowaybinding.html',
  styleUrl: './twowaybinding.css',
})
export class Twowaybinding {
  msg:String="Vidur"
  name:string=""
  isDisabled:boolean=true
  onClick():void{
    alert("Welcome"+this.name)
  }
  


}
