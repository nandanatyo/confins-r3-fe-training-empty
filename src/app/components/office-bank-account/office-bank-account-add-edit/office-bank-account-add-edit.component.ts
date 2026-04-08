import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { AdInsHelper } from "app/shared/AdInsHelper";
import { AdInsConstant } from "app/shared/AdInstConstant";
import { URLConstant } from "app/shared/constant/URLConstant";
import { NavigationConstant } from "app/shared/NavigationConstant";
import { NGXToastrService } from "app/shared/services/toastr.service";
import { forkJoin } from "rxjs";

@Component({
  selector: "app-office-bank-account-add-edit",
  templateUrl: "./office-bank-account-add-edit.component.html",
  styleUrls: [],
})
export class OfficeBankAccountAddEditComponent implements OnInit {
  PageName: string;
  OfficeBankId: number = 0;
  OfficeBankCode: string = "";
  IsEdit: boolean = false;
  Form = this.fb.group({
    RefOfficeId: ["", Validators.required],
    RefBankId: ["", Validators.required],
    OfficeBankAccCode: ["", Validators.required],
    OfficeBankAccBranch: ["", Validators.required],
    OfficeBankAccName: ["", Validators.required],
    OfficeBankNo: ["", Validators.required],
    RefCurrId: ["", Validators.required],
    BankAccType: ["", Validators.required],
    MrBankAccPurpose: ["", Validators.required],
  });
  Offices: any[] = [];
  Banks: any[] = [];
  Currs: any[] = [];
  Types: any[] = [
    {
      key: "BANK",
      value: "BANK",
    },
    {
      key: "CASH",
      value: "CASH",
    },
  ];
  Purposes: any[] = [];
  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService,
  ) {
    this.PageName = "Oba_add_edit";
    this.route.queryParams.subscribe((params) => {
      if (params["OfficeBankId"] != null) {
        this.OfficeBankId = params["OfficeBankId"];
      }
    });
  }

  ngOnInit(): void {
    forkJoin({
      banks: this.http.post(URLConstant.GetRefBankDropdown, null),
      offices: this.http.post(URLConstant.GetRefOfficeDropdown, null),
      purposes: this.http.post(URLConstant.GetRefMasterDropdown, null),
      currs: this.http.post(URLConstant.GetRefCurrDropdown, null),
    }).subscribe((res: any) => {
      this.Banks = res.banks;
      this.Offices = res.offices;
      this.Purposes = res.purposes;
      this.Currs = res.currs;
      if (this.OfficeBankId > 0) {
        this.IsEdit = true;
        this.http
          .post(URLConstant.GetOfficeBankAcc, {
            Id: this.OfficeBankId,
          })
          .subscribe((res: any) => {
            this.OfficeBankCode = res.OfficeBankAccCode;
            this.Form.patchValue({
              RefOfficeId: res.RefOfficeId,
              RefBankId: res.RefBankId,
              OfficeBankAccCode: res.OfficeBankAccCode,
              OfficeBankAccBranch: res.OfficeBankAccBranch,
              OfficeBankAccName: res.OfficeBankAccName,
              OfficeBankNo: res.OfficeBankAccNo,
              RefCurrId: res.RefCurrId,
              BankAccType: res.BankAccType,
              MrBankAccPurpose: res.RefMasterId,
            });
            this.Form.get("OfficeBankAccCode")?.disable();
          });
      }
    });
  }
  Handler = {
    callback: ($event) => this.Callback($event),
  };

  Callback(ev) {
    console.log(this.PageName + " " + ev);
  }

  Add() {
    console.log(this.Form);
    if (this.Form.invalid) {
      return;
    }
    this.http
      .post(URLConstant.AddEditOfficeBankAcc, {
        OfficeBankAccId: this.OfficeBankId,
        RefOfficeId: this.Form.value.RefOfficeId,
        RefBankId: this.Form.value.RefBankId,
        OfficeBankAccCode: (this.OfficeBankCode == "" ? this.Form.value.OfficeBankAccCode : this.OfficeBankCode),
        OfficeBankAccBranch: this.Form.value.OfficeBankAccBranch,
        OfficeBankAccName: this.Form.value.OfficeBankAccName,
        OfficeBankAccNo: this.Form.value.OfficeBankNo,
        RefCurrId: this.Form.value.RefCurrId,
        BankAccType: this.Form.value.BankAccType,
        MrBankAccPurpose: this.Purposes.find(
          (x) => x.RefMasterId == this.Form.value.MrBankAccPurpose,
        ).MasterCode,
      }, AdInsConstant.SpinnerOptions)
      .subscribe((res: any) => {
        this.toastr.successMessage(res.Message);
        this.Return();
      });
  }

  Return() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.OBA_PAGING]);
  }
}
