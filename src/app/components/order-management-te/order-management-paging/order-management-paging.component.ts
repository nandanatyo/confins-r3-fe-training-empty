import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-order-management-paging',
  templateUrl: './order-management-paging.component.html',
  styleUrls: ['./order-management-paging.component.css']
})
export class OrderManagementPagingComponent implements OnInit {
  pageName: string;

  constructor() {
    this.pageName = "Order_paging_hardian_raffaell";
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
