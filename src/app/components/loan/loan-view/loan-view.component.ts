import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-loan-view",
  templateUrl: "./loan-view.component.html",
  styleUrls: ["./loan-view.component.css"],
})
export class LoanViewComponent implements OnInit {
  PageName: string;

  constructor() {
    this.PageName = "Exercise_kelvinlihandy_loan-view";
  }

  ngOnInit(): void {}

  Handler = {
    callback: ($event) => this.Callback($event),
  };

  Callback(ev) {
    console.log(this.PageName + " " + ev);
  }
}
