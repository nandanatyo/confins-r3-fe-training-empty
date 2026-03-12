import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-product-te-view",
  templateUrl: "./product-te-view.component.html",
  styleUrls: ["./product-te-view.component.css"],
})
export class ProductTeViewComponent implements OnInit {
  PageName: string;

  constructor() {
    this.PageName = "Product-view-kel";
  }

  ngOnInit(): void {}

  Handler = {
    callback: ($event) => this.Callback($event),
  };

  Callback(ev) {
    console.log(this.PageName + " " + ev);
  }
}
