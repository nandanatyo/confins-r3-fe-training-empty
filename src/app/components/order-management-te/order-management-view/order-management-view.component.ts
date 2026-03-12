import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-order-management-view',
  templateUrl: './order-management-view.component.html',
  styleUrls: ['./order-management-view.component.css']
})
export class OrderManagementViewComponent implements OnInit {
  pageName: string;

  constructor() {
    this.pageName = "Orderview_hardianraffaell";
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
