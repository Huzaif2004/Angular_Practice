import { Component } from '@angular/core';
import { Dataservice } from '../dataservice';
import { Employee } from '../employee';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-component2',
  imports: [CommonModule],
  templateUrl: './component2.html',
  styleUrl: './component2.css',
})
export class Component2 {
  employees:Employee[]=[]
  constructor(private dataservice:Dataservice){
    this.employees=this.dataservice.getEmployees();
  }

}
