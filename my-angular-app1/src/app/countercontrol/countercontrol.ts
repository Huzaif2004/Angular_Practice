import { Component } from '@angular/core';
import { Counters } from '../counters';

@Component({
  selector: 'app-countercontrol',
  imports: [],
  templateUrl: './countercontrol.html',
  styleUrl: './countercontrol.css',
})
export class Countercontrol {
  constructor(private counter:Counters){
    
  }

}
