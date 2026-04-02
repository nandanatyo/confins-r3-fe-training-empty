import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-payment-allocation-paging",
  templateUrl: "./payment-allocation-paging.component.html",
  styleUrls: [],
})
export class PaymentAllocationPagingComponent implements OnInit {
  PageName: string;

  constructor() {
    this.PageName = "Pa_paging";
  }

  ngOnInit(): void {}

  Handler = {
    callback: ($event) => this.Callback($event),
  };

  Callback(ev) {
    console.log(this.PageName + " " + ev);
  }
}
