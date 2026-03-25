import { Component, OnInit } from '@angular/core';
import { UcPagingObj } from '../../../shared/model/uc-paging-obj.model';
import { Router } from '@angular/router';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { URLConstant } from '../../../shared/constant/URLConstant';

@Component({
  selector: 'app-office-paging',
  templateUrl: './office-paging.component.html',
  styleUrls: ['./office-paging.component.css']
})
export class OfficePagingComponent implements OnInit {
  pageName: string;
  constructor() {
    this.pageName = "Officepaging_justinchristopherlim";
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

