import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-reservation-paging',
  templateUrl: './reservation-paging.component.html',
  styleUrls: ['./reservation-paging.component.css']
})
export class ReservationPagingComponent implements OnInit {
pageName: string;

  constructor() {
    this.pageName = "Exercise2_kadekntn_reservation";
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
