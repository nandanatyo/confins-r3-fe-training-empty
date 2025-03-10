import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { AdInsConstant } from 'app/shared/AdInstConstant';
import { CriteriaObj } from 'app/shared/model/criteria-obj.model';
import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-uc-paging-test',
  templateUrl: './uc-paging-test.component.html',
  styleUrls: ['./uc-paging-test.component.css']
})
export class UcPagingTestComponent implements OnInit {
  searchObj: UcPagingObj = new UcPagingObj();

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.searchObj._url = "./assets/ucpaging/customer/searchCustomerTest.json";
    this.searchObj.pagingJson = "./assets/ucpaging/customer/searchCustomerTest.json";

    // let critObjEq: CriteriaObj = new CriteriaObj();
    // critObjEq.propName = "c.BANK_BRANCH";
    // critObjEq.restriction = AdInsConstant.RestrictionEq;
    // critObjEq.value = "JAWA TENGAH";
    // this.searchObj.addCritInput.push(critObjEq);

    let critObjEq: CriteriaObj = new CriteriaObj();
    critObjEq.propName = "c.BANK_BRANCH";
    critObjEq.restriction = AdInsConstant.RestrictionIn;
    critObjEq.listValue = ["JAWA TENGAH", "JAWA BARAT"]
    this.searchObj.addCritInput.push(critObjEq);
  }

  Add()
  {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.TEST_CustDetailTest]);
  }
}
