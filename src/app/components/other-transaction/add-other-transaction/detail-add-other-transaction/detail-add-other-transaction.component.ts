import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { FormArray, FormBuilder, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { AdInsConstant } from "app/shared/AdInstConstant";
import { URLConstant } from "app/shared/constant/URLConstant";
import { InputLookupObj } from "app/shared/model/input-lookup-obj.model";
import { PathConstant } from "app/shared/PathConstant";
import { NGXToastrService } from "app/shared/services/toastr.service";

@Component({
  selector: "app-detail-add-other-transaction",
  templateUrl: "./detail-add-other-transaction.component.html",
  styleUrls: [],
})
export class DetailAddOtherTransactionComponent implements OnInit {
  PrevData: any;
  Sum: number = 0;
  Form2 = this.fb.group({
    Office: ["", Validators.required],
    AllocationName: ["", Validators.required],
    AllocationId: ["", Validators.required],
    TransactionAmount: ["", Validators.required],
    Description: [""],
  });
  LookupInput: InputLookupObj = new InputLookupObj();
  Offices: any[] = [];
  DetailList: any[] = [];
  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService,
  ) {}
  ngOnInit(): void {
    this.LookupInput.urlJson =
      "./assets/uclookup/payment-alloc/lookup-payment-alloc-latihan.json";
    this.LookupInput.genericJson =
      "./assets/uclookup/payment-alloc/lookup-payment-alloc-latihan.json";
    this.LookupInput.pagingJson =
      "./assets/uclookup/payment-alloc/lookup-payment-alloc-latihan.json";
    this.http
      .post(URLConstant.GetRefOfficeDropdown, null)
      .subscribe((res: any) => {
        this.Offices = res.DropdownRefOffice;
      });
    const nav = this.router.getCurrentNavigation();
    this.PrevData = nav?.extras.state?.data;
    if (!this.PrevData) {
      this.PrevData = history.state.data;
    }
    console.log("data", this.PrevData);
  }

  PrevPage() {
    this.router.navigate([".."], {
      state: { data: this.PrevData },
      relativeTo: this.route,
    });
  }

  ReturnPage() {
    this.router.navigate([".."], {
      relativeTo: this.route,
    });
  }

  AddDetail() {
    if (this.Form2.invalid) {
      this.Form2.markAllAsTouched();
      console.log(this.Form2);
      return;
    }
    const newItem = {
      Allocation: {
        AllocationName: this.Form2.value.AllocationName,
        AllocationId: this.Form2.value.AllocationId
      },
      Office: {
        OfficeName: this.Form2.value.Office.OfficeName,
        OfficeId: this.Form2.value.Office.RefOfficeId
      },
      TransactionAmount: this.Form2.value.TransactionAmount,
      Description: this.Form2.value.Description
    };
    this.DetailList = [...this.DetailList, newItem];
    this.Sum += Number(newItem.TransactionAmount ?? 0);
    this.Form2.reset();
  }

  RemoveDetail(i: number) {
    const item = this.DetailList[i];
    this.Sum -= Number(item?.TransactionAmount ?? 0);
    this.DetailList.splice(i, 1);
  }

  GetLookupValue(ev: any) {
    this.Form2.patchValue({
      AllocationName: ev.AllocationName,
      AllocationId: ev.AllocationId
    })
  }

  Add() {
    let pass = true;
    if(!this.PrevData){
      this.toastr.errorMessage("Transaction Info missing");
      pass = false;
      return;
    }
    if(this.Sum > this.PrevData?.TransactionAmount){
      this.toastr.errorMessage("Detail amount cannot be higher than Transaction Amount");
      pass = false;
      return;
    }
    if(pass){
      const request = {
        TransactionType: this.PrevData?.TransactionType?.key,
        WayOfPayment: this.PrevData?.WayOfPayment?.key,
        OfficeBankAccountId: this.PrevData?.OfficeBankAccount?.OfficeBankId,
        TransactionAmount: this.PrevData?.TransactionAmount,
        ValueDate: this.PrevData?.ValueDate,
        ReferenceNo: this.PrevData?.ReferenceNo,
        Notes: this.PrevData?.Notes,
        TrxDets: this.DetailList?.map((l: any) => ({
          PaymentAllocationId: l.Allocation?.AllocationId,
          TransactionAmount: l.TransactionAmount,
          OfficeId: l.Office?.OfficeId,
          Description: l.Description
        }))
      };
      this.http.post(URLConstant.AddOtherTransaction, request, AdInsConstant.SpinnerOptions).subscribe((res: any) => {
        this.toastr.successMessage(res.Message);
        this.ReturnPage();
      });
    }
  }
}