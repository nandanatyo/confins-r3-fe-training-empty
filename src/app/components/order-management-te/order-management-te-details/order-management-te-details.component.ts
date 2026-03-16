import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-order-management-te-details',
  templateUrl: './order-management-te-details.component.html',
  styleUrls: ['./order-management-te-details.component.css']
})
export class OrderManagementTeDetailsComponent implements OnInit {
  pageName : string;
  constructor() {
     this.pageName = "Order_detail_jasonsw";
   }

  ngOnInit(): void {
  }

  handler = {
    callback: ($event) => {
      this.callback($event);
    },
  };

  callback(ev) {
    console.log(ev);
  }
}
