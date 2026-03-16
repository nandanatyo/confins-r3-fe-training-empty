import { Component, OnInit } from '@angular/core';

@Component({

  selector: 'app-reservation-management-te-paging',

  templateUrl: './reservation-management-te-paging.component.html',

  styleUrls: ['./reservation-management-te-paging.component.css']

})

export class ReservationManagementTePagingComponent implements OnInit {

  pageName: string;

  constructor() {

    this.pageName = "Exercise2_marcelloalvinskie_reservationpaging"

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

