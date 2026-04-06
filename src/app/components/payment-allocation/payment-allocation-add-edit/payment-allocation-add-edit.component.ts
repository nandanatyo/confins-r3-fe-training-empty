import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-payment-allocation-add-edit',
  templateUrl: './payment-allocation-add-edit.component.html',
  styleUrls: ['./payment-allocation-add-edit.component.css']
})
export class PaymentAllocationAddEditComponent implements OnInit {
  pageName: string;

  constructor() { 
    this.pageName = "";
  }

  ngOnInit(): void {
  }

  handler = {
    callback: ($event: any) => this.callback($event)
  };

  callback(ev : any){
    console.log(ev)
  }

}
