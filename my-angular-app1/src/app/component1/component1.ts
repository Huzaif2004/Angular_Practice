import { Component } from '@angular/core';
import { Employee } from '../employee';
import { Dataservice } from '../dataservice';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-component1',
  imports: [CommonModule],
  templateUrl: './component1.html',
  styleUrl: './component1.css',
})
export class Component1 {
  employees:Employee[]=[];
  employeenew:Employee[]=[];
  constructor(private dataservice:Dataservice){
    this.employees=this.dataservice.getEmployees();
    this.employeenew=this.employees.filter(x=>x.salary>50000)
    this.getEmployee();
  }
  
  getEmployee():void{
    console.log(this.employeenew);
  }
  


}
