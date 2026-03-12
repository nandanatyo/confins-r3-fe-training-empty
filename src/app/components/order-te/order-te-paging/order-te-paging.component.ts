import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-order-te-paging",
  templateUrl: "./order-te-paging.component.html",
  styleUrls: ["./order-te-paging.component.css"],
})
export class OrderTePagingComponent implements OnInit {
  PageName: string;

  constructor() {
    this.PageName = "Order-paging-kel";
  }

  ngOnInit(): void {}

  Handler = {
    callback: ($event) => this.Callback($event),
  };

  Callback(ev) {
    console.log(this.PageName + " " + ev);
  }
}
