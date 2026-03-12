import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-product-te-view",
  templateUrl: "./product-te-view.component.html",
  styleUrls: ["./product-te-view.component.css"],
})
export class ProductTeViewComponent implements OnInit {
  pageName: string;

  constructor() {
    this.pageName = "Productview_kadekntn";
   }

  ngOnInit(): void {}

  handler = {
    callback: ($event) => this.callback($event),
  };

  callback($event) {
    console.log($event);
  }
}
