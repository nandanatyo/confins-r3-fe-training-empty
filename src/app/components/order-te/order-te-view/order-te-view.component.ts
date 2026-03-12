import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-order-te-view",
  templateUrl: "./order-te-view.component.html",
  styleUrls: ["./order-te-view.component.css"],
})
export class OrderTeViewComponent implements OnInit {
  PageName: string;

  constructor() {
    this.PageName = "Order-view-kel";
  }

  ngOnInit(): void {}

  Handler = {
    callback: ($event) => this.Callback($event),
  };

  Callback(ev) {
    console.log(this.PageName + " " + ev);
  }
}
