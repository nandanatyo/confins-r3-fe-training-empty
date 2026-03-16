import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-order-management-te-view",
  templateUrl: "./order-management-te-view.component.html",
  styleUrls: ["./order-management-te-view.component.css"],
})
export class OrderManagementTeViewComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Orderview_jasonsw";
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
