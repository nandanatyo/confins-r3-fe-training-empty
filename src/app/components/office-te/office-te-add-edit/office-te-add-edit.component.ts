import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-office-te-add-edit',
  templateUrl: './office-te-add-edit.component.html',
  styleUrls: ['./office-te-add-edit.component.css']
})
export class OfficeTeAddEditComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Officeadd_felixstevanus";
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
