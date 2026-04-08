import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { AdInsHelper } from "app/shared/AdInsHelper";
import { AdInsConstant } from "app/shared/AdInstConstant";
import { URLConstant } from "app/shared/constant/URLConstant";
import { NavigationConstant } from "app/shared/NavigationConstant";
import { NGXToastrService } from "app/shared/services/toastr.service";

@Component({
  selector: "app-payment-allocation-add-edit",
  templateUrl: "./payment-allocation-add-edit.component.html",
  styleUrls: [],
})
export class PaymentAllocationAddEditComponent implements OnInit {
  PageName: string;
  AllocationId: number = 0;
  AllocationCode: string = "";
  IsEdit: boolean = false;
  Form = this.fb.group({
    AllocationCode: ["", Validators.required],
    AllocationName: ["", Validators.required],
    BaseCoa: [""],
    PaymentReceive: ["", Validators.required],
    PettyCash: ["", Validators.required],
    Active: [""],
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService,
  ) {
    this.PageName = "Pa_add_edit";
    this.route.queryParams.subscribe((params) => {
      if (params["AllocationId"] != null) {
        this.AllocationId = params["AllocationId"];
      }
    });
  }

  ngOnInit(): void {
    if (this.AllocationId > 0) {
      this.IsEdit = true;
      this.http
        .post(URLConstant.GetPaymentAlloc, {
          Id: this.AllocationId,
        })
        .subscribe((res: any) => {
          this.AllocationCode = res.PaymentAllocCode;
          this.Form.patchValue({
            AllocationCode: res.PaymentAllocCode,
            AllocationName: res.PaymentAllocationName,
            BaseCoa: res.BaseCoa,
            PaymentReceive: res.IsPaymentReceive == 'Y' ? true : false,
            PettyCash: res.IsPettyCash == 'Y' ? true : false,
            Active: res.IsActive == 'Y' ? true : false,
          });
        });
        this.Form.get("AllocationCode")?.disable();
    }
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
      this.Form.markAllAsTouched();
    }
    this.http
      .post(URLConstant.AddEditPaymentAlloc, {
        RefPaymentAllocId: this.AllocationId,
        PaymentAllocCode: this.AllocationCode,
        PaymentAllocationName: this.Form.value.AllocationName,
        BaseCoa: this.Form.value.BaseCoa,
        IsPaymentReceive: this.Form.value.PaymentReceive ? 'Y' : 'N',
        IsPettyCash: this.Form.value.PettyCash ? 'Y' : 'N',
        IsActive: this.Form.value.Active ? 'Y' : 'N',
      }, AdInsConstant.SpinnerOptions)
      .subscribe((res: any) => {
        this.toastr.successMessage(res.Message);
        this.Return();
      });
  }

  Return() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.PA_PAGING]);
  }
}
