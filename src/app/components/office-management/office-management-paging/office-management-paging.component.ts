import { Component, OnInit } from '@angular/core';
import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model';

@Component({
  selector: 'app-office-management-paging',
  templateUrl: './office-management-paging.component.html',
  styleUrls: ['./office-management-paging.component.css']
})
export class OfficeManagementPagingComponent implements OnInit {
inputPagingObj : UcPagingObj = new   UcPagingObj();
pageName: string;
  constructor() {
    this.pageName = "Officepaging_gilangfh"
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