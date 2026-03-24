import { Component, OnInit } from '@angular/core';
import { UcPagingObj } from '../../../shared/model/uc-paging-obj.model';
import { Router } from '@angular/router';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-office-paging',
  templateUrl: './office-paging.component.html',
  styleUrls: ['./office-paging.component.css']
})
export class OfficePagingComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Exam_dhitan_officepaging"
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
