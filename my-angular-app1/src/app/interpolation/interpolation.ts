import { Component } from '@angular/core';

@Component({
  selector: 'app-interpolation',
  imports: [],
  templateUrl: './interpolation.html',
  styleUrl: './interpolation.css',
})
export class Interpolation {
   public name: String = "Vidur Karthic";
   public age:number= 22;
   public address:String="Erode";
   public isNativeChennai:boolean=false;


}
