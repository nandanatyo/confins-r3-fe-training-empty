import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-loan-paging",
  templateUrl: "./loan-paging.component.html",
  styleUrls: ["./loan-paging.component.css"],
})
export class LoanPagingComponent implements OnInit {
  PageName: string;

  constructor() {
    this.PageName = "Exercise_kelvinlihandy_loan-paging";
  }

  ngOnInit(): void {}

  Handler = {
    callback: ($event) => this.Callback($event),
  };

  Callback(ev) {
    console.log(this.PageName + " " + ev);
  }
}
