import { formatDate } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { InputLookupObj } from 'app/shared/model/input-lookup-obj.model';
import { UcDropdownListConstant, UcDropdownListObj } from 'app/shared/model/library/uc-dropdown-list-obj.model';
import { response } from 'express';

@Component({
  selector: 'app-cust-detail-test',
  templateUrl: './cust-detail-test.component.html',
  styleUrls: ['./cust-detail-test.component.css']
})
export class CustDetailTestComponent implements OnInit {
  CustId: number = 0;
  ListAddrType: any[] = [];
  dropdownListIdentityTypeObj: UcDropdownListObj = new UcDropdownListObj();
  dropdownListGenderObj: UcDropdownListObj = new UcDropdownListObj();
  lookupInput: InputLookupObj = new InputLookupObj();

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

  constructor(private fb: FormBuilder, private http: HttpClient, private route: ActivatedRoute) {
    this.route.queryParams.subscribe(params => {
      if (params["CustId"] != null)
      {
        this.CustId = params["CustId"];
      }
    });
  }

  ngOnInit(): void {
    this.http.post(URLConstant.GetListKeyValueRefAddressKeyValue, {}).subscribe(
      (response: any) => {
        this.ListAddrType = response.ReturnObject
      })

    this.dropdownListIdentityTypeObj.apiPath = "/RefIdentityType/GetAllRefIdentityType";
    this.dropdownListIdentityTypeObj.requestObj = {};
    this.dropdownListIdentityTypeObj.customObjName = "ListIdentityType";
    this.dropdownListIdentityTypeObj.customKey = "RefIdentityTypeId";
    this.dropdownListIdentityTypeObj.customValue = "IdentityTypeName";
    this.dropdownListIdentityTypeObj.ddlType = UcDropdownListConstant.DDL_TYPE_ONE;

    this.dropdownListGenderObj.ddlType = UcDropdownListConstant.DDL_TYPE_ONE;

    this.lookupInput.urlJson = "./assets/uclookup/Bank/lookupCustBankTest.json";
    this.lookupInput.genericJson = "./assets/uclookup/Bank/lookupCustBankTest.json";
    this.lookupInput.pagingJson = "./assets/uclookup/Bank/lookupCustBankTest.json";

    if (this.CustId > 0)
    {
      this.GetData();
    }
  }

  GetData()
  {
    this.http.post(URLConstant.GetCustAndCustAddrByCustId, {Id: this.CustId}).subscribe(
      (response:any) => {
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

        let objPatch = {
          BankName: response.BankName
        }
        this.lookupInput.nameSelect = response.BankName;
        this.lookupInput.jsonSelect = objPatch;
      })
  }

  get GetFormAddressList(): FormArray {
    return this.FormCustomer.get('AddressList') as FormArray;
  }

  SetFormArray()
  {
    const addressForm = this.fb.group({
      RefAddrId: ['', Validators.required],
      Address: ['', Validators.required]
    })

    this.GetFormAddressList.push(addressForm);

    console.log(this.FormCustomer)
  }

  DeleteFormArray(index)
  {
    this.GetFormAddressList.removeAt(index);
  }

  GetLookupBankValue(ev)
  {
    console.log(ev)
    this.FormCustomer.patchValue({
      BankName: ev.BankName,
      BankBranch: ev.BankBranch
    })
  }

  AddEditCustomer()
  {
    console.log(this.FormCustomer.value)
  }
}
