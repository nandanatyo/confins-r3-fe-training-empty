import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-reservation-details",
  templateUrl: "./reservation-details.component.html",
  styleUrls: ["./reservation-details.component.css"],
})
export class ReservationDetailsComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Exercise2_jason_details";
  }

  ngOnInit(): void {}

  handler = {
    callback: ($event) => {
      this.callback($event);
    },
  };

  callback(ev) {
    console.log(ev);
  }
}
