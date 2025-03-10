import { formatDate } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { AdInsConstant } from 'app/shared/AdInstConstant';
import { CommonConstant } from 'app/shared/constant/CommonConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { CustAddrObj } from 'app/shared/model/customer/cust-addr-obj.model';
import { ReqAddEditCustAndCustAddrObj } from 'app/shared/model/customer/req-add-edit-cust-and-cust-addr-obj.model';
import { ReqAddEditCustObj } from 'app/shared/model/customer/req-add-edit-cust-obj.model';
import { InputLookupObj } from 'app/shared/model/input-lookup-obj.model';
import { UcDropdownListConstant, UcDropdownListObj } from 'app/shared/model/library/uc-dropdown-list-obj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { NGXToastrService } from 'app/shared/services/toastr.service';

@Component({
  selector: 'app-customer-detail-uc',
  templateUrl: './customer-detail-uc.component.html',
  styleUrls: ['./customer-detail-uc.component.css']
})
export class CustomerDetailUcComponent implements OnInit {
  CustId: number = 0;
  IsReady: boolean = false;
  ListAddrTypes: any[];
  ListIdentityTypes: any[];
  dropdownListIdentityTypeObj: UcDropdownListObj = new UcDropdownListObj();
  lookupInput: InputLookupObj = new InputLookupObj();

  FormCustomer = this.fb.group({
    CustFullName: ['', Validators.required],
    DOB: ['', Validators.required],
    BankName: ['',Validators.required],
    BankBranch: ['', Validators.required],
    BankAccNo: ['', Validators.required],
    IdNo: ['', Validators.required],
    Gender: ['', Validators.required],
    IsMarried: [false],
    RefIdentityTypeId: ['', Validators.required],
    AddressList: this.fb.array([])
  })

  constructor(private fb : FormBuilder, private route: ActivatedRoute, private router: Router, private http: HttpClient,
    private toastr: NGXToastrService
  ) {
    this.route.queryParams.subscribe(params => {
      if(params["CustId"] != null)
      {
        this.CustId = params["CustId"]
      }
    })
  }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllIdentityTypes, {}).subscribe(
      (response: any) => {
        this.ListIdentityTypes = response.ListIdentityType;
      })

    this.http.post(URLConstant.GetAllRefAddress, {}).subscribe(
      (response: any) => {
        this.ListAddrTypes = response.ListRefAddr;
      })

    this.dropdownListIdentityTypeObj.apiPath = "/v1/RefIdentityType/GetAllRefIdentityType";
    this.dropdownListIdentityTypeObj.requestObj = {};
    this.dropdownListIdentityTypeObj.customObjName = "ListIdentityType";
    this.dropdownListIdentityTypeObj.customKey = "RefIdentityTypeId";
    this.dropdownListIdentityTypeObj.customValue = "IdentityTypeName";
    this.dropdownListIdentityTypeObj.enviromentUrl = URLConstant.env.LocalHostBE;
    this.dropdownListIdentityTypeObj.ddlType = UcDropdownListConstant.DDL_TYPE_ONE;
    this.dropdownListIdentityTypeObj.isSelectOutput = true;

    this.lookupInput.urlJson = "./assets/uclookup/Bank/lookupCustomerBank.json";
    this.lookupInput.pagingJson = "./assets/uclookup/Bank/lookupCustomerBank.json";
    this.lookupInput.genericJson = "./assets/uclookup/Bank/lookupCustomerBank.json";
    this.lookupInput.urlEnviPaging = URLConstant.env.LocalHostBE + "/v1";

    if (this.CustId > 0)
    {
      this.getData()
    }
  }
  
  getData()
  {
    this.http.post(URLConstant.GetCustAndCustAddrByCustId, {Id : this.CustId}).subscribe(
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

        let objPatch = {
          BankName: response.BankName
        }
        this.lookupInput.nameSelect = objPatch.BankName;
        this.lookupInput.jsonSelect = objPatch;

        if (response.ListCustAddrObj != null && response.ListCustAddrObj.length > 0)
        {
          for(let i=0; i < response.ListCustAddrObj.length; i++)
          {
            const addressForm = this.fb.group({
              RefAddrId: [response.ListCustAddrObj[i].RefAddrId, [Validators.required]],
              Addr: [response.ListCustAddrObj[i].Address, [Validators.required]]
            })
        
            this.GetFormAddressList.push(addressForm);
          }
        }

        this.IsReady = true;
    })
  }

  getLookUpBankValue(ev)
  {
    console.log(ev)
    this.FormCustomer.patchValue({
      BankName: ev.BankName,
      BankBranch: ev.BankBranch
    })
  }

  UpdateValidationIdNo(ev)
  {
    this.FormCustomer.controls.IdNo.clearValidators();
    this.FormCustomer.controls.IdNo.setValidators([Validators.required, Validators.pattern("^[0-9]+$")]);

    if (ev.selectedObj.IdentityTypeCode == CommonConstant.MrIdTypeCodeEKTP)
    {
      this.FormCustomer.controls.IdNo.addValidators([Validators.minLength(16), Validators.maxLength(16)])
    }

    this.FormCustomer.controls.IdNo.updateValueAndValidity();
  }

  get GetFormAddressList(): FormArray {
    return this.FormCustomer.get('AddressList') as FormArray;
  }

  SetFormArray()
  {
    const addressForm = this.fb.group({
      RefAddrId: ['', [Validators.required]],
      Addr: ['', [Validators.required]]
    })

    this.GetFormAddressList.push(addressForm);
  }

  DeleteFormArray(index)
  {
    this.GetFormAddressList.removeAt(index); 
  }

  AddEditProduct()
    {
      let reqObj = new ReqAddEditCustAndCustAddrObj();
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

      for (let i = 0; i < this.GetFormAddressList.length; i++)
      {
        let custAddrObj = new CustAddrObj();
        custAddrObj.RefAddrId = this.GetFormAddressList.controls[i]['controls'].RefAddrId.value;
        custAddrObj.Address = this.GetFormAddressList.controls[i]['controls'].Addr.value;

        reqObj.ListCustAddrObj.push(custAddrObj);
      }
      
      this.http.post(URLConstant.AddEditCustAndCustAddr, reqObj, AdInsConstant.SpinnerOptions).subscribe(
        (response: any) => {
          this.toastr.successMessage(response.Message);
          AdInsHelper.RedirectUrl(this.router, [NavigationConstant.CUSTOMER_PAGING]);
        })
    }

  BackToPaging()
  {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.CUSTOMER_PAGING])
  }

  Check()
  {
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
}
