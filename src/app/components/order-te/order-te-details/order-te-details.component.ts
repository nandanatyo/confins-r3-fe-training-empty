import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-order-te-details',
  templateUrl: './order-te-details.component.html',
  styleUrls: ['./order-te-details.component.css']
})
export class OrderTeDetailsComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Orderdetail_dhitan"
  }

  ngOnInit(): void {
  }

  handler = {
    callback: ($event) => this.callback($event)
  };

  callback(ev) {
    console.log(ev);
  }


}
