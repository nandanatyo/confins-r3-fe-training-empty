import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-office-add-edit',
  templateUrl: './office-add-edit.component.html',
  styleUrls: ['./office-add-edit.component.css']
})
export class OfficeAddEditComponent implements OnInit {
  pageName: string;

  constructor() {
    this.pageName = "Office_add_edit_hardian";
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
