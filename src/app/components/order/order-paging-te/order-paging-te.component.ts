import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-order-paging-te',
  templateUrl: './order-paging-te.component.html',
  styleUrls: ['./order-paging-te.component.css']
})
export class OrderPagingTeComponent implements OnInit {

  pageName: string;

  constructor() {
    this.pageName = "Order_paging_selflearn_akmal"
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
