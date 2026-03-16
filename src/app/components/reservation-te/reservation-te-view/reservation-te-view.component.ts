import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-reservation-te-view',
  templateUrl: './reservation-te-view.component.html',
  styleUrls: ['./reservation-te-view.component.css']
})
export class ReservationTeViewComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Exercise2_darleneac_reservationview";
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
