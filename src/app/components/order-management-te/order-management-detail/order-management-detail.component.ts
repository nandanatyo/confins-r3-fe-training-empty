import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-order-management-detail',
  templateUrl: './order-management-detail.component.html',
  styleUrls: ['./order-management-detail.component.css']
})
export class OrderManagementDetailComponent implements OnInit {
  pageName: string;

  constructor() {
    this.pageName = "Order_detail_hardianraffaell";
   }

  ngOnInit(): void {
  }

  handler = {
    callback: ($event) => this.callback($event)
  };

  callback(ev) {
    console.log(ev)
  }

}
