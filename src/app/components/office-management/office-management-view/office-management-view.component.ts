import { Component, OnInit } from '@angular/core';
import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model';

@Component({
  selector: 'app-office-management-view',
  templateUrl: './office-management-view.component.html',
  styleUrls: ['./office-management-view.component.css']
})
export class OfficeManagementViewComponent implements OnInit {
 inputPagingObj : UcPagingObj = new   UcPagingObj();
pageName: string;
  constructor() {
    this.pageName = "Exam_office_view"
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
