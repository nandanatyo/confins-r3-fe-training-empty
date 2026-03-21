import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-loan-paging',
  templateUrl: './loan-paging.component.html',
  styleUrls: ['./loan-paging.component.css']
})
export class LoanPagingComponent implements OnInit {
  pageName: string;

  constructor() {
    this.pageName = "Exercise_nathanalexius_loanpaging";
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
