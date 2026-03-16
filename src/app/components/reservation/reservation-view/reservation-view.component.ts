import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-reservation-view',
  templateUrl: './reservation-view.component.html',
  styleUrls: ['./reservation-view.component.css']
})
export class ReservationViewComponent implements OnInit {
pageName: string;

  constructor() {
    this.pageName = "Reservationview_kadekntn";
   }

  ngOnInit(): void {
  }

  handler={
    callback: ($event) => this.callback($event)
  }

  callback($event){
    console.log($event);
  }

}

