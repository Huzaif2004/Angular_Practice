import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-productspecifications',
  imports: [],
  templateUrl: './productspecifications.html',
  styleUrl: './productspecifications.css',
})
export class Productspecifications implements OnInit{
  constructor(private activatedRoute:ActivatedRoute){

  }
  productId!:any
  ngOnInit(): void {
    this.productId=this.activatedRoute.parent?.snapshot.paramMap.get('id')
    
  }

}
