import { Injectable } from '@angular/core';
import { Employee } from './employee';

@Injectable({
  providedIn: 'root',
})
export class Dataservice {
  employees:Employee[]=[
    {id:1,name:"Gokul",department:"IT",salary:50000},
    {id:2,name:"Ahamed",department:"IT",salary:40000},
    {id:3,name:"Varun",department:"CSE",salary:60000},
  ]
  getEmployees():Employee[]{
    return this.employees;
  }
  
}
