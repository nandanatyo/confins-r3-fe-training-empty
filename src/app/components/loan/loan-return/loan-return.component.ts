import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-loan-return',
  templateUrl: './loan-return.component.html',
  styleUrls: ['./loan-return.component.css']
})
export class LoanReturnComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Exercise_loanedit_richardchrysander"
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
