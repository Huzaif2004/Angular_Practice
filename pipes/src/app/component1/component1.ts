import { AsyncPipe, CommonModule, CurrencyPipe, DatePipe, TitleCasePipe } from '@angular/common';
import { Component, inject, Pipe } from '@angular/core';
import { PipeService } from '../pipe-service';
import { Observable } from 'rxjs';
import { PrefixPipe } from '../prefix-pipe';

@Component({
  selector: 'app-component1',
  imports: [CurrencyPipe,TitleCasePipe,DatePipe,AsyncPipe,CommonModule,PrefixPipe],
  templateUrl: './component1.html',
  styleUrl: './component1.css',
})
export class Component1 {
 
  users:Observable<any>;
  constructor(private pipe_service:PipeService){
    this.users=this.pipe_service.getUsers();
  }

  amount=123789.45
  company='acme-corporation'
  purchasedOn = '2024-07-08';
  name='Ahamed Al Huzaif';

}
