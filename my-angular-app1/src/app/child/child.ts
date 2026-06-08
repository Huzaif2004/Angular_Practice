import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [CommonModule],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {
  @Input()
  name!:string
  @Output()
  msgEvent=new EventEmitter<string>()
  redClick(){
    this.msgEvent.emit("Red Button Clicked")
  }
  blueClick(){
    this.msgEvent.emit("Blue button clicked")
  }
  greenClick(){
    this.msgEvent.emit("Green Button Clicked")
  }
  
}
