import { Component, OnInit } from '@angular/core';
import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model';

@Component({
  selector: 'app-office-management-detail',
  templateUrl: './office-management-detail.component.html',
  styleUrls: ['./office-management-detail.component.css']
})
export class OfficeManagementDetailComponent implements OnInit {
inputPagingObj : UcPagingObj = new   UcPagingObj();
pageName: string;
  constructor() {
    this.pageName = "Exam_office_detail_gilangfh"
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