import { Component } from '@angular/core';
type User= {
  name: string | null,
  age: number | null
}
@Component({
  selector: 'app-admin',
  imports: [],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
  standalone:true
})
export class Admin {
  user!: User | null

  ngOnInit(){
    this.user={
        name:"Ahamed Al Huzaif",
        age:22
    }
  }
  
  

}
