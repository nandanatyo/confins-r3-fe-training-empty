import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-loan-add-edit",
  templateUrl: "./loan-add-edit.component.html",
  styleUrls: ["./loan-add-edit.component.css"],
})
export class LoanAddEditComponent implements OnInit {
  PageName: string;

  constructor() {
    this.PageName = "Exercise_kelvinlihandy_loan-add-edit";
  }

  ngOnInit(): void {}

  Handler = {
    callback: ($event) => this.Callback($event),
  };

  Callback(ev) {
    console.log(this.PageName + " " + ev);
  }
}
