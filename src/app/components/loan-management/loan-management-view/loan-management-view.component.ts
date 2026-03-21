import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-loan-management-view',
  templateUrl: './loan-management-view.component.html',
  styleUrls: ['./loan-management-view.component.css']
})
export class LoanManagementViewComponent implements OnInit {
pageName: string;
  constructor() {
    this.pageName = "Exercise_gilangfh_loanview"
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
