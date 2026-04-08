import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { AdInsConstant } from 'app/shared/AdInstConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { ReqAddEditPaymentAllocationObj } from 'app/shared/model/payment-allocation/req-add-edit-payment-alloc-obj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { NGXToastrService } from 'app/shared/services/toastr.service';

@Component({
  selector: 'app-payment-allocation-add-edit',
  templateUrl: './payment-allocation-add-edit.component.html'
})
export class PaymentAllocationAddEditComponent implements OnInit {
  RefPaymentAllocId: number = 0;
  
  FormPaymentAlloc = this.fb.group({
    PaymentAllocCode: ['', Validators.required],
    PaymentAllocName: ['', Validators.required],
    BaseCoa: [''],
    IsPaymentReceive: ['', Validators.required],
    IsPettyCash: ['', Validators.required],
    IsActive: ['Y', Validators.required]
  });

  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private http: HttpClient, private toastr: NGXToastrService) {
    this.route.queryParams.subscribe(params => {
      if (params["RefPaymentAllocId"] != null) {
        this.RefPaymentAllocId = params["RefPaymentAllocId"];
      }
    });
  }

  ngOnInit(): void {
    console.log("Id: " + this.RefPaymentAllocId)
    if (this.RefPaymentAllocId > 0) {
      this.http.post(URLConstant.GetEditRefPaymentAlloc, { Id: this.RefPaymentAllocId }).subscribe(
        (response: any) => {
          this.FormPaymentAlloc.patchValue({
            PaymentAllocCode: response.PaymentAllocCode,
            PaymentAllocName: response.PaymentAllocName,
            BaseCoa: response.BaseCoa,
            IsPaymentReceive: response.IsPaymentReceive === 'Y', 
            IsPettyCash: response.IsPettyCash === 'Y',
            IsActive: response.IsActive === 'Y'
          });
        }
      );
    }
  }

  SaveForm() {
    let reqObj = new ReqAddEditPaymentAllocationObj();
    reqObj.RefPaymentAllocId = this.RefPaymentAllocId;
    reqObj.PaymentAllocCode = this.FormPaymentAlloc.controls.PaymentAllocCode.value;
    reqObj.PaymentAllocName = this.FormPaymentAlloc.controls.PaymentAllocName.value;
    reqObj.BaseCoa = this.FormPaymentAlloc.controls.BaseCoa.value;
    reqObj.IsPaymentReceive = this.FormPaymentAlloc.controls.IsPaymentReceive.value ? 'Y' : 'N';
    reqObj.IsPettyCash = this.FormPaymentAlloc.controls.IsPettyCash.value ? 'Y' : 'N';
    
    if(this.RefPaymentAllocId > 0) {
        reqObj.IsActive = this.FormPaymentAlloc.controls.IsActive.value ? 'Y' : 'N';
    } else {
        reqObj.IsActive = 'Y'; 
    }

    this.http.post(URLConstant.AddEditRefPaymentAlloc, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        this.BackToPaging();
      }
    );
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.PAYMENT_ALLOCATION_PAGING]);
  }
}