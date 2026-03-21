import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-loan-management-detail',
  templateUrl: './loan-management-detail.component.html',
  styleUrls: ['./loan-management-detail.component.css']
})
export class LoanManagementDetailComponent implements OnInit {
pageName: string;
  constructor() {
    this.pageName = "Exercise_gilangfh_detailloan"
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
