import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-office-view",
  templateUrl: "./office-view.component.html",
  styleUrls: ["./office-view.component.css"],
})
export class OfficeViewComponent implements OnInit {
  PageName: string;

  constructor() {
    this.PageName = "Exam_kelvinlihandy_office-view";
  }

  ngOnInit(): void {}

  Handler = {
    callback: ($event) => this.Callback($event),
  };

  Callback(ev) {
    console.log(this.PageName + " " + ev);
  }
}
