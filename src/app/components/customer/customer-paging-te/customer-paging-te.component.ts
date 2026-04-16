import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-customer-paging-te',
  templateUrl: './customer-paging-te.component.html',
  styleUrls: ['./customer-paging-te.component.css']
})
export class CustomerPagingTeComponent implements OnInit {
  pageName: string;

  constructor() {
    this.pageName = "Customer_paging_selflearn_akmal"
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
