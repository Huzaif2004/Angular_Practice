import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { Todoservice } from '../todoservice';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-pipes',
  imports: [CommonModule],
  templateUrl: './pipes.html',
  styleUrl: './pipes.css',
})
export class Pipes implements OnInit{
  
  name:string="Ahamed"
  topic:string='We are learning angular'
  amount:number=5000.0002
  today=new Date()
  user={
    name:"Ahamed",
    company:"Cognizant",
    role:"INTERN"
  }
  constructor(private todoservice:Todoservice){

  }
  todos!:Observable<any[]>;
  ngOnInit():void{
    setTimeout(()=>{

      this.todos=this.todoservice.getTodos();
    },5000);


  }
}
