import { Component, OnInit } from '@angular/core';
import { Productservice } from '../productservice';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-productlist',
  imports: [CommonModule,RouterLink],
  templateUrl: './productlist.html',
  styleUrl: './productlist.css',
})
export class Productlist implements OnInit{
  products:any[]=[]
  constructor(private productservice:Productservice){

  }
  ngOnInit(): void {
    this.productservice.getAllProducts().subscribe((data)=>{
      this.products=data
    })
  }

}
