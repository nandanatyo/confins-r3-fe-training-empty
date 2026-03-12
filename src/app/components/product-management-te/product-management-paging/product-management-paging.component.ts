import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-product-management-paging',
  templateUrl: './product-management-paging.component.html',
  styleUrls: ['./product-management-paging.component.css']
})
export class ProductManagementPagingComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Productpagingjuen";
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
