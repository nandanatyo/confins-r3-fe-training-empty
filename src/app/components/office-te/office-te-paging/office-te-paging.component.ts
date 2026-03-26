import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-office-te-paging',
  templateUrl: './office-te-paging.component.html',
  styleUrls: ['./office-te-paging.component.css']
})
export class OfficeTePagingComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Officepaging_felixstevanus";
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
