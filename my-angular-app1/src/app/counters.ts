import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Counters {
  count:number=0
  incrementCount():void{
    this.count+=1;
  }
  decrementCount():void{
    this.count-=1;
  }
  resetCount():void{
    this.count=0;
  }
  
}
