import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-order-te-view',
  templateUrl: './order-te-view.component.html',
  styleUrls: ['./order-te-view.component.css']
})
export class OrderTeViewComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Orderview_dhitan"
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
