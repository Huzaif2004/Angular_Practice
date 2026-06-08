import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-switchdemo',
  imports: [CommonModule,FormsModule],
  templateUrl: './switchdemo.html',
  styleUrl: './switchdemo.css',
})
export class Switchdemo {
  color:string=""
  background_color:string=""

}
