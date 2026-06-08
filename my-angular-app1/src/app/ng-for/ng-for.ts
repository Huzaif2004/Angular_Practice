import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ng-for',
  imports: [CommonModule],
  templateUrl: './ng-for.html',
  styleUrl: './ng-for.css',
})
export class NgFor {
   fruits:string[]=["Apple","Banana","Mango"]
   students=[{
    "id":1,
    "name":"Vidur",
    "marks":98
   },
   {
    "id":2,
    "name":"Arun",
    "marks":96
   },
   {
    "id":3,
    "name":"Varun",
    "marks":97
   },
  ]

}
