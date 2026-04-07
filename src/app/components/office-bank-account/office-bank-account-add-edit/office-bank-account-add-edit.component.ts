import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { AdInsConstant } from 'app/shared/AdInstConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { ReqAddEditOfficeBankAccountObj } from 'app/shared/model/office-bank-account/req-add-edit-off-bank-acc-obj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { NGXToastrService } from 'app/shared/services/toastr.service';

@Component({
  selector: 'app-office-bank-account-add-edit',
  templateUrl: './office-bank-account-add-edit.component.html',
  styleUrls: ['./office-bank-account-add-edit.component.css']
})
export class OfficeBankAccountAddEditComponent implements OnInit {
  OfficeBankAccId = 0;
  ListRefOffice: any[] = [];
  ListRefBank: any[] = [];
  ListRefCurr: any[] = [];
  ListBankAccPurpose: any[] = [];

  FormOffBankAcc = this.fb.group({
    RefOfficeId: ['', Validators.required],
    RefBankId: ['', Validators.required],
    OfficeBankAccCode: ['', Validators.required],
    OfficeBankAccBranch: ['', Validators.required],
    OfficeBankAccName: ['', Validators.required],
    OfficeBankAccNo: ['', Validators.required],
    RefCurrId: ['', Validators.required],
    BankAccType: ['', Validators.required],
    MrBankAccPurpose: ['', Validators.required]
  })

  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private http: HttpClient, private toastr: NGXToastrService) {
    this.route.queryParams.subscribe(params => {
      if(params["OfficeBankAccId"] != null){
        this.OfficeBankAccId = params["OfficeBankAccId"]
      }
    })
   }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRefBank, {}).subscribe(
      (response: any) => {
        this.ListRefBank = response.ListRefBank
      }
    )

    this.http.post(URLConstant.GetAllRefCurr, {}).subscribe(
      (response: any) => {
        this.ListRefCurr = response.ListRefCurr
      }
    )

    this.http.post(URLConstant.GetAllRefMaster, {}).subscribe(
      (response: any) => {
        this.ListBankAccPurpose = response.ListMaster
      }
    )

    this.http.post(URLConstant.GetAllRefOffices, {}).subscribe(
      (response: any) => {
        this.ListRefOffice = response.ListRefOffice
      }
    )

    if(this.OfficeBankAccId > 0){
      this.http.post(URLConstant.GetEditOffBankAccObjabskandsad, {Id : this.OfficeBankAccId}).subscribe(
        (response: any) => {
          this.FormOffBankAcc.patchValue(
            {
              RefOfficeId: response.RefOfficeId,
              RefBankId: response.RefBankId,
              OfficeBankAccCode: response.OfficeBankAccCode,
              OfficeBankAccBranch: response.OfficeBankAccBranch,
              OfficeBankAccName: response.OfficeBankAccName,
              OfficeBankAccNo: response.OfficeBankAccNo,
              RefCurrId: response.RefCurrId,
              BankAccType: response.BankAccType,
              MrBankAccPurpose: response.MrBankAccPurpose
            }
          )
        }
      )
    }
  }

  AddEditOffBankAcc(){
    let reqObj = new ReqAddEditOfficeBankAccountObj();
    reqObj.OfficeBankAccId = this.OfficeBankAccId;
    reqObj.RefOfficeId = this.FormOffBankAcc.controls.RefOfficeId.value;
    reqObj.RefBankId = this.FormOffBankAcc.controls.RefBankId.value;
    reqObj.OfficeBankAccCode = this.FormOffBankAcc.controls.OfficeBankAccCode.value;
    reqObj.OfficeBankAccBranch = this.FormOffBankAcc.controls.OfficeBankAccBranch.value;
    reqObj.OfficeBankAccName = this.FormOffBankAcc.controls.OfficeBankAccName.value;
    reqObj.OfficeBankAccNo = this.FormOffBankAcc.controls.OfficeBankAccNo.value;
    reqObj.RefCurrId = this.FormOffBankAcc.controls.RefCurrId.value;
    reqObj.BankAccType = this.FormOffBankAcc.controls.BankAccType.value;
    reqObj.MrBankAccPurpose = this.FormOffBankAcc.controls.MrBankAccPurpose.value;

    this.http.post(URLConstant.AddEditOffBankAcc, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.successMessage);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.OFFICE_BANK_ACCOUNT_PAGING]);
      }
    )
  }

  BackToPaging(){
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.OFFICE_BANK_ACCOUNT_PAGING])
  }

  Check(){
    const invalid = [];
    const controls = this.FormOffBankAcc.controls;
    for(const name in controls){
      if(controls[name].invalid){
        invalid.push(name);
      }
    }

    console.log(invalid);
    console.log(this.FormOffBankAcc);
  }

}
