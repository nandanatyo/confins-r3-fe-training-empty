import { Component, OnInit } from '@angular/core';

@Component({

  selector: 'app-reservation-management-te-detail',

  templateUrl: './reservation-management-te-detail.component.html',

  styleUrls: ['./reservation-management-te-detail.component.css']

})

export class ReservationManagementTeDetailComponent implements OnInit {

  pageName: string;

  constructor() {

    this.pageName = "Exercise2_marcelloalvinskie_reservationdetail"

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

