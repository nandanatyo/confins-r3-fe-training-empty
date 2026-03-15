import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-customer-management-te-detail',
  templateUrl: './customer-management-te-detail.component.html',
  styleUrls: ['./customer-management-te-detail.component.css']
})
export class CustomerManagementTeDetailComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Custdetail_darlene";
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
