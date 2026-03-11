import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { formatDate } from '@angular/common';
import { InputLookupObj } from '../../../shared/model/input-lookup-obj.model';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { AdInsConstant } from '../../../shared/AdInstConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { ReqAddEditCustObj } from '../../../shared/model/customer/req-add-edit-cust-obj.model';
import { CommonConstant } from '../../../shared/constant/CommonConstant';
import { NGXToastrService } from '../../../shared/services/toastr.service';
import { ReqCustAddr } from '../../../shared/model/customer/req-cust-addr.model';

@Component({
  selector: 'app-customer-add',
  templateUrl: './customer-add.component.html',
  styleUrls: ['./customer-add.component.css']
})
export class CustomerAddComponent implements OnInit {
  CustId: number = 0;
  ListIdentityTypes: any[];
  lookupInput: InputLookupObj = new InputLookupObj();
  ListAddrType: any[];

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
    AddressList: this.fb.array([]) // ini form arraynya
  })

  constructor(private fb: FormBuilder, // karena butuh form
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NGXToastrService, // buat loading screen gitu
    private http: HttpClient
  ) {
    this.route.queryParams.subscribe(params => {
      if (params["CustId"] != null) {
        this.CustId = params["CustId"]
      }
    })
  }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllIdentityType, {}).subscribe( // buat dropdown identity type
      (response: any) => { // ambil responsenya
        this.ListIdentityTypes = response.ListIdentityType; // yang response. itu sesuaiin sama nama listnya di swagger/backendnya, habis itu di mapping lewat this.ListIdentityTypes ke variabel yang tadi diatas udah dibikin.
      }
    )
    // buat dropdown address type
    this.http.post(URLConstant.GetListKeyValueRefAddressKeyValue, {}).subscribe(
      (response: any) => {
        this.ListAddrType = response.ReturnObject;
      }
    )

    this.lookupInput.urlJson = "./assets/lookup/lookupBankTraining.json";
    this.lookupInput.genericJson = "./assets/lookup/lookupBankTraining.json";
    this.lookupInput.pagingJson = "./assets/lookup/lookupBankTraining.json";

    if (this.CustId > 0) {
      this.http.post(URLConstant.GetCustAndCustAddrById, { id: this.CustId }).subscribe(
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
          });
        });
    }
  }
  // dari sini kebawah mboh rak ti, js pray to God man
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
    this.FormCustomer.controls.AddressList.value.forEach(e => {
      var addr = new ReqCustAddr();
      addr.CustId = this.CustId;
      addr.RefAddrId = e.RefAddrId;
      addr.Address = e.Address;
      reqObj.listCustAddrs.ListCustAddr.push(addr)
    })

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
    console.log(ev)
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

    console.log(this.FormCustomer)
  }

  DeleteFormArray(index) {
    this.GetFormAddressList.removeAt(index);
  }

}

