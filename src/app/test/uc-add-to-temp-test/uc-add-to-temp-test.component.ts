import { Component, OnInit } from '@angular/core';
import { UcTempPagingObj } from 'app/shared/model/temp-paging/uc-temp-paging-obj.model';

@Component({
  selector: 'app-uc-add-to-temp-test',
  templateUrl: './uc-add-to-temp-test.component.html',
  styleUrls: ['./uc-add-to-temp-test.component.css']
})
export class UcAddToTempTestComponent implements OnInit {
  listSelected: Array<string> = new Array<string>();
  tempPagingObj: UcTempPagingObj = new UcTempPagingObj();

  constructor() { }

  ngOnInit(): void {
    this.tempPagingObj.urlJson = "./assets/ucpaging/ucTempPaging/testTempPaging.json";
    this.tempPagingObj.pagingJson = "./assets/ucpaging/ucTempPaging/testTempPaging.json";
  }

  addToTemp(ev)
  {
    this.listSelected = ev.TempListId;
  }

  Submit()
  {

  }
}
