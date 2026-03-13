import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-order-te-detail",
  templateUrl: "./order-te-detail.component.html",
  styleUrls: ["./order-te-detail.component.css"],
})
export class OrderTeDetailComponent implements OnInit {
  PageName: string;

  constructor() {
    this.PageName = "Order-detail-kel";
  }

  ngOnInit(): void {}

  Handler = {
    callback: ($event) => this.Callback($event),
  };

  Callback(ev) {
    console.log(this.PageName + " " + ev);
  }
}
