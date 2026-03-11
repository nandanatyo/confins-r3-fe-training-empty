import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { FormArray, FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { NGXToastrService } from "app/shared/services/toastr.service";
import { InputLookupObj } from "app/shared/model/input-lookup-obj.model";
import { ReqAddEditCustObj } from "app/shared/model/customer/req-add-edit-cust-obj.model";
import { URLConstant } from "app/shared/constant/URLConstant";
import { formatDate } from "@angular/common";
import { CommonConstant } from "app/shared/constant/CommonConstant";
import { AdInsConstant } from "app/shared/AdInstConstant";
import { AdInsHelper } from "app/shared/AdInsHelper";
import { NavigationConstant } from "app/shared/NavigationConstant";
import { ReqListCustAddrObj } from "app/shared/model/customer/req-list-cust-addr-obj.model";
import { ReqCustAddrObj } from "app/shared/model/customer/req-cust-addr-obj";
import { forEach, reduce } from "core-js/core/array";

@Component({
  selector: "app-customer-add",
  templateUrl: "./customer-add.component.html",
  styleUrls: ["./customer-add.component.css"],
})
export class CustomerAddComponent implements OnInit {
  CustId: number = 0;
  ListIdentityTypes: any[];
  LookupInput: InputLookupObj = new InputLookupObj();
  ListAddrType: any[] = [];

  FormCustomer = this.fb.group({
    CustFullName: ["", Validators.required],
    DOB: ["", Validators.required],
    BankName: ["", Validators.required],
    BankBranch: ["", Validators.required],
    BankAccNo: ["", Validators.required],
    IdNo: ["", Validators.required],
    Gender: ["", Validators.required],
    IsMarried: [false],
    RefIdentityTypeId: ["", Validators.required],
    AddressList: this.fb.array([]),
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService,
  ) {
    this.route.queryParams.subscribe((params) => {
      if (params["CustId"] != null) {
        this.CustId = params["CustId"];
      }
    });
  }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllIdentityType, {}).subscribe((res: any) => {
      this.ListIdentityTypes = res.ListIdentityType;
    });
    this.http
      .post(URLConstant.GetListKeyValueRefAddressKeyValue, {})
      .subscribe((res: any) => {
        this.ListAddrType = res.ReturnObject;
      });

    this.LookupInput.urlJson = "./assets/uclookup/Bank/lookupBankTraining.json";
    this.LookupInput.genericJson =
      "./assets/uclookup/Bank/lookupBankTraining.json";
    this.LookupInput.pagingJson =
      "./assets/uclookup/Bank/lookupBankTraining.json";

    if (this.CustId > 0) {
      this.http
        .post(URLConstant.GetCustByCustIdLocal, { Id: this.CustId })
        .subscribe((response: any) => {
          this.FormCustomer.patchValue({
            CustFullName: response.CustFullName,
            DOB: formatDate(response.Dob, "yyyy-MM-dd", "en-US"),
            BankName: response.BankName,
            BankBranch: response.BankBranch,
            BankAccNo: response.BankAccountNo,
            IdNo: response.IdNo,
            Gender: response.Gender,
            IsMarried: response.IsMarried,
            RefIdentityTypeId: response.RefIdentityTypeId,
            AddressList: response.CustAddrs,
          });
          this.LookupInput.idSelect = response.BankName;
          this.LookupInput.nameSelect = response.BankName;
          const addressArray = this.FormCustomer.get(
            "AddressList",
          ) as FormArray;
          addressArray.clear();
          response.CustAddrs?.forEach((addr) =>
            addressArray.push(this.createAddress(addr)),
          );
        });
    }
  }

  createAddress(addr?: any): FormGroup {
    return this.fb.group({
      RefAddrId: [addr?.RefAddrId || "", Validators.required],
      Address: [addr?.Address || "", Validators.required],
    });
  }

  UpdateValidationIdNo(ev) {
    let index = this.ListIdentityTypes.findIndex(
      (x) => x.RefIdentityTypeId == ev.target.value,
    );
    this.FormCustomer.controls.IdNo.clearValidators();
    this.FormCustomer.controls.IdNo.setValidators([
      Validators.required,
      Validators.pattern("^[0-9]+$"),
    ]);

    if (
      this.ListIdentityTypes[index].IdentityTypeCode ==
      CommonConstant.MrIdTypeCodeEKTP
    ) {
      this.FormCustomer.controls.IdNo.addValidators([
        Validators.minLength(16),
        Validators.maxLength(16),
      ]);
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
    reqObj.RefIdentityTypeId =
      this.FormCustomer.controls.RefIdentityTypeId.value;
    this.FormCustomer.controls.AddressList?.value?.forEach((e: any) => {
      let addr = new ReqCustAddrObj();
      addr.CustId = this.CustId;
      addr.RefAddrId = e.RefAddrId;
      addr.Address = e.Address;
      reqObj.ListCustAddrs.ListCustAddr.push(addr);
    });

    this.http
      .post(URLConstant.AddEditCustomer, reqObj, AdInsConstant.SpinnerOptions)
      .subscribe((response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [
          NavigationConstant.CUSTOMER_PAGING,
        ]);
      });
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.CUSTOMER_PAGING]);
  }

  Check() {
    const invalid = [];
    const controls = this.FormCustomer.controls;
    for (const name in controls) {
      if (controls[name].invalid) {
        invalid.push(name);
      }
    }

    console.log(invalid);
    console.log(this.FormCustomer);
  }

  GetLookupBankValue(ev) {
    console.log(ev);
    this.FormCustomer.patchValue({
      BankName: ev.BankName,
      BankBranch: ev.BankBranch,
    });
  }

  get GetFormAddressList(): FormArray {
    return this.FormCustomer.get("AddressList") as FormArray;
  }

  SetFormArray() {
    const addressForm = this.fb.group({
      RefAddrId: ["", Validators.required],
      Address: ["", Validators.required],
    });
    this.GetFormAddressList.push(addressForm);

    console.log(this.FormCustomer);
  }

  DeleteFormArray(index) {
    this.GetFormAddressList.removeAt(index);
  }
}
