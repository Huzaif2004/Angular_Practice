import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';
import { Productservice } from '../productservice';

@Component({
  selector: 'app-productdetails',
  imports: [RouterLink,RouterOutlet],
  templateUrl: './productdetails.html',
  styleUrl: './productdetails.css',
})
export class Productdetails implements OnInit{
  constructor(private activatedRoute:ActivatedRoute,private productservice:Productservice){

  }
  product:any=[]
  productId!:any
  ngOnInit(): void {
    this.productId=this.activatedRoute.snapshot.paramMap.get('id')
    this.productservice.getProductById(this.productId).subscribe((data)=>{
      this.product=data
    })
  }


}
