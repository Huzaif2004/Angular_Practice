import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
type User={
  id:number,
  name:string,
  age:number
}
@Injectable({
  providedIn: 'root',
})
export class PipeService {
  user:User[]=[
    {
      id:1,
      name:'Ahamed',
      age:22
    },
    {
      id:2,
      name:'Vidur',
      age:22
    },

  ]
  getUsers():Observable<User[]>{
    return of(this.user);
  }

  
}
