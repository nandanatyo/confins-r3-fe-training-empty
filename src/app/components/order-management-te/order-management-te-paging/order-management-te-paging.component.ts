import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-order-management-te-paging',
  templateUrl: './order-management-te-paging.component.html',
  styleUrls: ['./order-management-te-paging.component.css']
})
export class OrderManagementTePagingComponent implements OnInit {
  pageName: string;

  constructor() {
    this.pageName = "Orderpaging_kadekntn";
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