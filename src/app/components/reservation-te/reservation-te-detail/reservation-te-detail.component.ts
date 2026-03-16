import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-reservation-te-detail',
  templateUrl: './reservation-te-detail.component.html',
  styleUrls: ['./reservation-te-detail.component.css']
})
export class ReservationTeDetailComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Exercise2_darleneac_reservationdetail";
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
