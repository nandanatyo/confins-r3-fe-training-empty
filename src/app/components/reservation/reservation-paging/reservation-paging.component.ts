import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-reservation-paging",
  templateUrl: "./reservation-paging.component.html",
  styleUrls: ["./reservation-paging.component.css"],
})
export class ReservationPagingComponent implements OnInit {
  PageName: string;

  constructor() {
    this.PageName = "Exercise2_kelvinlihandy_reservation_paging";
  }

  ngOnInit(): void {}

  Handler = {
    callback: ($event) => this.Callback($event),
  };

  Callback(ev) {
    console.log(this.PageName + " " + ev);
  }
}
