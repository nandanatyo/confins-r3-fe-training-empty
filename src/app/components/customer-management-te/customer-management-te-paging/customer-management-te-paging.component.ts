import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-customer-management-te-paging',
  templateUrl: './customer-management-te-paging.component.html',
  styleUrls: ['./customer-management-te-paging.component.css']
})
export class CustomerManagementTePagingComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Custpaging_darlene";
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
