import { Component, OnInit } from '@angular/core';
import { UcViewGenericObj } from '../../../shared/model/uc-view-generic-obj.model';
import { Router } from '@angular/router';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { AdInsHelper } from '../../../shared/AdInsHelper';

@Component({
  selector: 'app-office-view',
  templateUrl: './office-view.component.html',
  styleUrls: ['./office-view.component.css']
})
export class OfficeViewComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Exam_dhitan_officeview"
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
