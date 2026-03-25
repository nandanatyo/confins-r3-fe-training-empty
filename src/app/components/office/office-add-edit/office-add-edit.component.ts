import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-office-add-edit",
  templateUrl: "./office-add-edit.component.html",
  styleUrls: ["./office-add-edit.component.css"],
})
export class OfficeAddEditComponent implements OnInit {
  PageName: string;

  constructor() {
    this.PageName = "Exam_kelvinlihandy_office-add-edit";
  }

  ngOnInit(): void {}

  Handler = {
    callback: ($event) => this.Callback($event),
  };

  Callback(ev) {
    console.log(this.PageName + " " + ev);
  }
}
