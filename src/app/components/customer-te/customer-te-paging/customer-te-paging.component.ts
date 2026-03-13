import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-customer-te-paging',
  templateUrl: './customer-te-paging.component.html',
  styleUrls: ['./customer-te-paging.component.css']
})
export class CustomerTePagingComponent implements OnInit {
  pageName: string;

  constructor() {
    this.pageName = "Customerpaging_devanp";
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
