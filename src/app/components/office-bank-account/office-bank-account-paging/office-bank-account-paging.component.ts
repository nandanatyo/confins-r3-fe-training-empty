import { UcPagingObj } from 'app/shared/model/uc-paging-obj.model';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-office-bank-account-paging',
  templateUrl: './office-bank-account-paging.component.html',
  styleUrls: ['./office-bank-account-paging.component.css']
})
export class OfficeBankAccountPagingComponent implements OnInit {
  inputPagingObj: UcPagingObj = new UcPagingObj()

  constructor(private router: Router) {   }

  ngOnInit(): void {
    this.inputPagingObj._url = './assets/ucpaging/office-bank-account/searchOfficeBankAcc.json',
    this.inputPagingObj.pagingJson = './assets/ucpaging/office-bank-account/searchOfficeBankAcc.json'
  }

  Add(){
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.OFFICE_BANK_ACCOUNT_ADD_EDIT])
  }

}
