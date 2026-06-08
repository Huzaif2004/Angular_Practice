import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Productservice } from '../productservice';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  
  constructor(private router:Router,private productservice:Productservice){

  }
  goToProducts(){
    this.router.navigate(['/products'])
    
      
  }
  goToContact():void{
     this.router.navigate(['/contactus'])
  }

}
