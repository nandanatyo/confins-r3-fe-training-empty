import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-loan-view',
  templateUrl: './loan-view.component.html',
  styleUrls: ['./loan-view.component.css']
})
export class LoanViewComponent implements OnInit {
  pageName: string;

  constructor() {
    this.pageName = "Exercise_JocelynAmeliaWinatha_LoanView";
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
