import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-office-bank-account-add-edit",
  templateUrl: "./office-bank-account-add-edit.component.html",
  styleUrls: [],
})
export class OfficeBankAccountAddEditComponent implements OnInit {
  PageName: string;

  constructor() {
    this.PageName = "Oba_add_edit";
  }

  ngOnInit(): void {}

  Handler = {
    callback: ($event) => this.Callback($event),
  };

  Callback(ev) {
    console.log(this.PageName + " " + ev);
  }
}
