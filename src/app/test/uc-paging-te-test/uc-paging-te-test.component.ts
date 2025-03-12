import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-uc-paging-te-test',
  templateUrl: './uc-paging-te-test.component.html',
  styleUrls: ['./uc-paging-te-test.component.css']
})
export class UcPagingTeTestComponent implements OnInit {
  pageName: string;

  constructor() {
    this.pageName = "Customerpagingtest_teresa";
  }

  ngOnInit(): void {
  }

  handler = {
    callback: ($event) => this.callback($event)
  };

  callback(ev)
  {
    console.log(ev)
  }
}
