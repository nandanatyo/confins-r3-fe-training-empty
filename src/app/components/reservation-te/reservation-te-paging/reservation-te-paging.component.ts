import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-reservation-te-paging',
  templateUrl: './reservation-te-paging.component.html',
  styleUrls: ['./reservation-te-paging.component.css']
})
export class ReservationTePagingComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Exercise2_darleneac_reservationpaging";
   }

  ngOnInit(): void {
  }

  handler = {
    callback: ($event) => this.callback($event)
  };

  callback(ev){
    console.log(ev)
  };

}
