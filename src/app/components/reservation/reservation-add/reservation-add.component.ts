import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-reservation-add',
  templateUrl: './reservation-add.component.html',
  styleUrls: ['./reservation-add.component.css']
})
export class ReservationAddComponent implements OnInit {
pageName: string;

  constructor() {
    this.pageName = "Exercise2_kadekntn_reservationadd";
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
