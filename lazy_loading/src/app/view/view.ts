import { Component } from '@angular/core';

@Component({
  selector: 'app-view',
  imports: [],
  templateUrl: './view.html',
  styleUrl: './view.css',
  standalone:true
})
export class View {
  n:number=0
  increment():void{
    this.n+=1
  }
  decrement():void{
    this.n-=1
  }
  numbers=[10,20,30]
  sum:number=0
  squares:any[]=[]
  filtered:any[]=[]
  students=[
    {
      name:"Ahamed",
      age:22
    },
    {
      name:"Vidur",
      age:22
    },
    {
      name:"Varun",
      age:22
    }
  ]
  
  reduceNumbers(){
    this.sum=this.numbers.reduce((a,b)=>a+b,0)
    
  }
  print():void{
    this.numbers.forEach(num=>{
      console.log(num)
    })
  }
  mapValues():void{
    this.squares=this.numbers.map(num=>num*2)
  }
  filterValues():void{
    this.filtered=this.numbers.filter(num=>num%2===0&&num%3===0)
  }



}
