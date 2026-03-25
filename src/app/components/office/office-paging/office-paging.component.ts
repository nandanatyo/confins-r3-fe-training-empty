import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-office-paging',
  templateUrl: './office-paging.component.html',
  styleUrls: ['./office-paging.component.css']
})
export class OfficePagingComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Officepaging_richardchrysander"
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
