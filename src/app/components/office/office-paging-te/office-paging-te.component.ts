import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-office-paging-te',
  templateUrl: './office-paging-te.component.html',
  styleUrls: ['./office-paging-te.component.css']
})
export class OfficePagingTeComponent implements OnInit {
  pageName: string;

  constructor() {
    this.pageName = "Officepaging_akmal"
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
