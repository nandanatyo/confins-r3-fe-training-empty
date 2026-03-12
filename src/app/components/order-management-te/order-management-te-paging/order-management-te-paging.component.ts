import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-order-management-te-paging',
  templateUrl: './order-management-te-paging.component.html',
  styleUrls: ['./order-management-te-paging.component.css']
})
export class OrderManagementTePagingComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Orderpaging_marcelloalvinskie"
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
