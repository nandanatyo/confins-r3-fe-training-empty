import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-order-management-te-detail',
  templateUrl: './order-management-te-detail.component.html',
  styleUrls: ['./order-management-te-detail.component.css']
})
export class OrderManagementTeDetailComponent implements OnInit {

    pageName: string;

  constructor() {
    this.pageName = "Order_detail_kadekntn";
   }

  ngOnInit(): void {
  }

  handler={
    callback: ($event) => this.callback($event)
  }

  callback($event){
    console.log($event);
  }
}
