import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-reservation-management-paging',
  templateUrl: './reservation-management-paging.component.html',
  styleUrls: ['./reservation-management-paging.component.css']
})
export class ReservationManagementPagingComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Reservationpagingjuen";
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
