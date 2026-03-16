import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-reservation-view",
  templateUrl: "./reservation-view.component.html",
  styleUrls: ["./reservation-view.component.css"],
})
export class ReservationViewComponent implements OnInit {
  PageName: string;

  constructor() {
    this.PageName = "Exercise2_kelvinlihandy_reservation_view";
  }

  ngOnInit(): void {}

  Handler = {
    callback: ($event) => this.Callback($event),
  };

  Callback(ev) {
    console.log(this.PageName + " " + ev);
  }
}
