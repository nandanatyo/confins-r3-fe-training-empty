import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-payment-allocation-paging',
  templateUrl: './payment-allocation-paging.component.html',
  styleUrls: ['./payment-allocation-paging.component.css']
})
export class PaymentAllocationPagingComponent implements OnInit {
  pageName: string;

  constructor() {
    this.pageName = "";
   }

  ngOnInit(): void {
  }

  handler = {
    callback: ($event: any) => this.callback($event)
  };

  callback(ev: any){
    console.log(ev)
  }

}
