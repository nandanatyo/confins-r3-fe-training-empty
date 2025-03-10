import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { AdInsConstant } from 'app/shared/AdInstConstant';
import { CriteriaObj } from 'app/shared/model/criteria-obj.model';
import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-customer-paging',
  templateUrl: './customer-paging.component.html',
  styleUrls: ['./customer-paging.component.css']
})
export class CustomerPagingComponent implements OnInit {
  inputUcPagingObj: UcPagingObj = new UcPagingObj();

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.inputUcPagingObj._url = './assets/ucpaging/customer/searchCustomer.json';
    this.inputUcPagingObj.pagingJson = './assets/ucpaging/customer/searchCustomer.json'

    // let critObjEq: CriteriaObj = new CriteriaObj();
    // critObjEq.propName = "c.BANK_BRANCH";
    // critObjEq.restriction = AdInsConstant.RestrictionEq;
    // critObjEq.value = "JAWA TENGAH";
    // this.inputUcPagingObj.addCritInput.push(critObjEq);

    // let critObjIn: CriteriaObj = new CriteriaObj();
    // critObjIn.propName = "c.BANK_BRANCH";
    // critObjIn.restriction = AdInsConstant.RestrictionIn;
    // critObjIn.listValue = ["JAWA TENGAH", "JAWA BARAT"];
    // this.inputUcPagingObj.addCritInput.push(critObjIn);
  }

  Add()
  {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.CUSTOMER_DETAIL])
  }
}
