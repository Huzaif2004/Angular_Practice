import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Productservice } from '../productservice';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-productreview',
  imports: [JsonPipe],
  templateUrl: './productreview.html',
  styleUrl: './productreview.css',
})
export class Productreview {
  constructor(private activatedRoute:ActivatedRoute,private productservice:Productservice){

  }
  productId!:any
  product:any=[]
  ngOnInit(): void {
    this.productId=this.activatedRoute.parent?.snapshot.paramMap.get('id')
    this.product=this.productservice.getProductById(this.productId).subscribe((data)=>{
      this.product=data
    })
    
  }

}
