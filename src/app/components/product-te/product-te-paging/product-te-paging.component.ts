import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-product-te-paging",
  templateUrl: "./product-te-paging.component.html",
  styleUrls: ["./product-te-paging.component.css"],
})
export class ProductTePagingComponent implements OnInit {
  PageName: string;

  constructor() {
    this.PageName = "Product-paging-kel";
  }

  ngOnInit(): void {}

  Handler = {
    callback: ($event) => this.Callback($event),
  };

  Callback(ev) {
    console.log(this.PageName + " " + ev);
  }
}
