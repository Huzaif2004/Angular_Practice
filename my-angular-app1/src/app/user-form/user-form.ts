import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-form',
  imports: [CommonModule,FormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm {
  username:string=""
  submittedForm:any=null
  onSubmit(userForm:any):void{
      this.submittedForm=userForm.value;
      console.log(userForm.value.username);
  }

}
