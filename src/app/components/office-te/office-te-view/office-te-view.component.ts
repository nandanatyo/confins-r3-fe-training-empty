import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-office-te-view',
  templateUrl: './office-te-view.component.html',
  styleUrls: ['./office-te-view.component.css']
})
export class OfficeTeViewComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Officeview_felixstevanus";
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
