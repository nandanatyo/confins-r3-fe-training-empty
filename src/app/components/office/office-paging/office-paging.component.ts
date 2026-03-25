import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-office-paging",
  templateUrl: "./office-paging.component.html",
  styleUrls: ["./office-paging.component.css"],
})
export class OfficePagingComponent implements OnInit {
  PageName: string;

  constructor() {
    this.PageName = "Exam_kelvinlihandy_office-paging";
  }

  ngOnInit(): void {}

  Handler = {
    callback: ($event) => this.Callback($event),
  };

  Callback(ev) {
    console.log(this.PageName + " " + ev);
  }
}
