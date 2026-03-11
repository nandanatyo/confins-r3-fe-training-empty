import { Component, OnInit } from '@angular/core';
import { CommonConstant } from 'app/shared/constant/CommonConstant';
import { NGXToastrService } from 'app/shared/services/toastr.service';
import { formatDate } from '@angular/common';
import { FormArray, Validators, FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { AdInsConstant } from 'app/shared/AdInstConstant';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { ReqAddEditCustObj } from 'app/shared/model/customer/req-add-edit-cust-obj.model';
import { InputLookupObj } from 'app/shared/model/input-lookup-obj.model';
import { ReqCustAddrObj } from 'app/shared/model/customer/req-cust-addr.model';

@Component({
  selector: 'app-customer-add',
  templateUrl: './customer-add.component.html',
  styleUrls: ['./customer-add.component.css']
})
export class CustomerAddComponent implements OnInit {
  CustId: number = 0;
  ListIdentityTypes: any[];
  lookupInput: InputLookupObj = new InputLookupObj();
  ListAddrType: any[] = [];

  FormCustomer = this.fb.group({
    CustFullName: ['', Validators.required],
    DOB: ['', Validators.required],
    BankName: ['', Validators.required],
    BankBranch: ['', Validators.required],
    BankAccNo: ['', Validators.required],
    IdNo: ['', Validators.required],
    Gender: ['', Validators.required],
    IsMarried: [false],
    RefIdentityTypeId: ['', Validators.required],
    AddressList: this.fb.array([])
  })

  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private http: HttpClient, private toastr: NGXToastrService) {
    this.route.queryParams.subscribe(params => {
      if (params["CustId"] != null) {
        this.CustId = params["CustId"]
      }
    })
  }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllIdentityType, {}).subscribe(
      (response: any) => {
        this.ListIdentityTypes = response.ListIdentityType;
      })

    this.http.post(URLConstant.GetListKeyValueAddressValue, {}).subscribe(
      (response: any) => {
        this.ListAddrType = response.ReturnObject;
      })

    this.lookupInput.urlJson = "./assets/lookup/lookupBankTraining.json";
    this.lookupInput.genericJson = "./assets/lookup/lookupBankTraining.json";
    this.lookupInput.pagingJson = "./assets/lookup/lookupBankTraining.json";

    if (this.CustId > 0) {
      this.http.post(URLConstant.GetCustByCustId, { Id: this.CustId }).subscribe(
        (response: any) => {
          this.FormCustomer.patchValue({
            CustFullName: response.CustFullName,
            DOB: formatDate(response.Dob, 'yyyy-MM-dd', 'en-US'),
            BankName: response.BankName,
            BankBranch: response.BankBranch,
            BankAccNo: response.BankAccountNo,
            IdNo: response.IdNo,
            Gender: response.Gender,
            IsMarried: response.IsMarried,
            RefIdentityTypeId: response.RefIdentityTypeId
          })

          this.lookupInput.nameSelect = response.BankName

          const addressFormArray = this.FormCustomer.get('AddressList') as FormArray;
          addressFormArray.clear();

          if (response.CustAddrs && response.CustAddrs.length > 0) {
            response.CustAddrs.forEach((addr: any) => {
              const addressGroup = this.fb.group({
                RefAddrId: [addr.RefAddrId],
                Address: [addr.Address]
              });
              addressFormArray.push(addressGroup);
            });
          }

          /*if (response.ListCustAddr != null && response.ListCustAddr.length > 0) {
            this.GetFormAddressList.clear();
            response.ListCustAddr.forEach(item => {
              const addressForm = this.fb.group({
                RefAddrId: [item.RefAddrId, Validators.required],
                Address: [item.Address, Validators.required]
              });
              this.GetFormAddressList.push(addressForm);
            });
          }*/
        })
    }
  }

  UpdateValidationIdNo(ev) {
    let index = this.ListIdentityTypes.findIndex(x => x.RefIdentityTypeId == ev.target.value);
    this.FormCustomer.controls.IdNo.clearValidators();
    this.FormCustomer.controls.IdNo.setValidators([Validators.required, Validators.pattern("^[0-9]+$")]);

    if (this.ListIdentityTypes[index].IdentityTypeCode == CommonConstant.MrIdTypeCodeEKTP) {
      this.FormCustomer.controls.IdNo.addValidators([Validators.minLength(16), Validators.maxLength(16)])
    }
    this.FormCustomer.controls.IdNo.updateValueAndValidity();
  }

  AddEditCustomer() {
    if (this.FormCustomer.invalid) {
      this.toastr.warningMessage("Please check your input.");
      return;
    }

    let reqObj = new ReqAddEditCustObj();
    reqObj.CustId = this.CustId;
    reqObj.CustFullName = this.FormCustomer.controls.CustFullName.value;
    reqObj.Dob = this.FormCustomer.controls.DOB.value;
    reqObj.BankName = this.FormCustomer.controls.BankName.value;
    reqObj.BankBranch = this.FormCustomer.controls.BankBranch.value;
    reqObj.BankAccountNo = this.FormCustomer.controls.BankAccNo.value;
    reqObj.IdNo = this.FormCustomer.controls.IdNo.value;
    reqObj.Gender = this.FormCustomer.controls.Gender.value;
    reqObj.IsMarried = this.FormCustomer.controls.IsMarried.value;
    reqObj.RefIdentityTypeId = this.FormCustomer.controls.RefIdentityTypeId.value;

    this.FormCustomer.controls.AddressList.value.forEach(control => {
      let addrObj = new ReqCustAddrObj();
      addrObj.CustId = this.CustId;
      addrObj.RefAddrId = control.RefAddrId;
      addrObj.Address = control.Address;
      reqObj.ListCustAddrs.ListCustAddr.push(addrObj);
    });

    this.http.post(URLConstant.AddEditCustomer, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.CUSTOMER_PAGING]);
      })
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.CUSTOMER_PAGING])
  }

  Check() {
    const invalid = [];
    const controls = this.FormCustomer.controls;
    for (const name in controls) {
      if (controls[name].invalid) {
        invalid.push(name);
      }
    }
    console.log(invalid)
    console.log(this.FormCustomer)
  }

  GetLookupBankValue(ev) {
    this.FormCustomer.patchValue({
      BankName: ev.BankName,
      BankBranch: ev.BankBranch
    })
  }

  get GetFormAddressList(): FormArray {
    return this.FormCustomer.get('AddressList') as FormArray;
  }

  SetFormArray() {
    const addressForm = this.fb.group({
      RefAddrId: ['', Validators.required],
      Address: ['', Validators.required]
    })
    this.GetFormAddressList.push(addressForm);
  }

  DeleteFormArray(index) {
    this.GetFormAddressList.removeAt(index);
  }
}
