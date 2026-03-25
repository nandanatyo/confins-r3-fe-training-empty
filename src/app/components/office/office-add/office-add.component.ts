import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-office-add',
  templateUrl: './office-add.component.html',
  styleUrls: ['./office-add.component.css']
})
export class OfficeAddComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Exam_dhitan_officeadd"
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
