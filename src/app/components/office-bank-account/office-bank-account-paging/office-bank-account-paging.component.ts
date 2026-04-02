import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-office-bank-account-paging",
  templateUrl: "./office-bank-account-paging.component.html",
  styleUrls: [],
})
export class OfficeBankAccountPagingComponent implements OnInit {
  PageName: string;

  constructor() {
    this.PageName = "Oba_paging";
  }

  ngOnInit(): void {}

  Handler = {
    callback: ($event) => this.Callback($event),
  };

  Callback(ev) {
    console.log(this.PageName + " " + ev);
  }
}
