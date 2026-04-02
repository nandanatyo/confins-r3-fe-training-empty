import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-payment-allocation-add-edit",
  templateUrl: "./payment-allocation-add-edit.component.html",
  styleUrls: [],
})
export class PaymentAllocationAddEditComponent implements OnInit {
  PageName: string;

  constructor() {
    this.PageName = "Pa_add_edit";
  }

  ngOnInit(): void {}

  Handler = {
    callback: ($event) => this.Callback($event),
  };

  Callback(ev) {
    console.log(this.PageName + " " + ev);
  }
}
