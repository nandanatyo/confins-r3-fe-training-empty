
import { Component, OnInit } from '@angular/core';
import { UcTempPagingObj } from 'app/shared/model/temp-paging/uc-temp-paging-obj.model';

@Component({
  selector: 'app-uc-addtotemp-cust-test',
  templateUrl: './uc-addtotemp-cust-test.component.html',
  styleUrls: ['./uc-addtotemp-cust-test.component.css']
})
export class UcAddtotempCustTestComponent implements OnInit {
  tempPagingObj: UcTempPagingObj = new UcTempPagingObj();

  constructor() { }

  ngOnInit(): void {
    this.tempPagingObj.urlJson = "./assets/ucpaging/ucTempPaging/customer/addToTempCust.json";
    this.tempPagingObj.pagingJson = "./assets/ucpaging/ucTempPaging/customer/addToTempCust.json";
  }

  addToTemp(ev)
  {
    console.log(ev)
  }

}
