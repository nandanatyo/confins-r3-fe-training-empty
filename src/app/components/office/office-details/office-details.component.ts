import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-office-details',
  templateUrl: './office-details.component.html',
  styleUrls: ['./office-details.component.css']
})
export class OfficeDetailsComponent implements OnInit {
  pageName: string;

  constructor() {
    this.pageName = "Exam_deva_office_details";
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
