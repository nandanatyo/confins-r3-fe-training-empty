import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-product-management-te-view",
  templateUrl: "./product-management-te-view.component.html",
  styleUrls: ["./product-management-te-view.component.css"],
})
export class ProductManagementTeViewComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Productview_jasonsw";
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
