import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-order-te-paging',
  templateUrl: './order-te-paging.component.html',
  styleUrls: ['./order-te-paging.component.css']
})
export class OrderTePagingComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Orderpaging_dhitan_v2"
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
