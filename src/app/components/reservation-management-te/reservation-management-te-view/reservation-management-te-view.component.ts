import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-reservation-management-te-view',
  templateUrl: './reservation-management-te-view.component.html',
  styleUrls: ['./reservation-management-te-view.component.css']
})
export class ReservationManagementTeViewComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Exercise2_jocelynameliawinatha_reservationview"
  }

  ngOnInit(): void {

  }

  handler = {
    callback: ($event) => this.callback($event)
  };

  callback(ev) {
    console.log(ev)
  }


}
