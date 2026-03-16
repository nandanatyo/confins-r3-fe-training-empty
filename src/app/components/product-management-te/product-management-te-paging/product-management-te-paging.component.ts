import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-product-management-te-paging",
  templateUrl: "./product-management-te-paging.component.html",
  styleUrls: ["./product-management-te-paging.component.css"],
})
export class ProductManagementTePagingComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Product_paging_jason";
  }

  ngOnInit(): void {}

  handler = {
    callback: ($event) => {
      this.callback($event);
    },
  };

  callback(ev) {
    console.log(ev);
  }
}
