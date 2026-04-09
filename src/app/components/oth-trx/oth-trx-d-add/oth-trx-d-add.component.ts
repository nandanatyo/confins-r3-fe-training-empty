import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { OthTrxService } from '../oth-trx.service';
import { NGXToastrService } from 'app/shared/services/toastr.service';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { InputLookupObj } from 'app/shared/model/input-lookup-obj.model';
import { ReqAddOthTrxDObj } from 'app/shared/model/oth-trx/req-add-oth-trx-d-obj.model';

@Component({
  selector: 'app-oth-trx-d-add',
  templateUrl: './oth-trx-d-add.component.html',
  styleUrls: ['./oth-trx-d-add.component.css']
})
export class OthTrxDAddComponent implements OnInit {
  model: any;
  listDetail: any[] = [];
  ListRefOffice: any[] = [];
  lookupInput: InputLookupObj = new InputLookupObj();
  totalAmount = 0;

  transactionTypeMap: any = {
    'OTH_DISB': 'Other Disburse',
    'OTH_RCV': 'Other Receive'
  };

  formDetail = this.fb.group({
    AllocationId: ['', Validators.required],
    AllocationName: ['', Validators.required],
    RefOfficeId: ['', Validators.required],
    Amount: [0, Validators.required],
    Description: ['']
  });

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private service: OthTrxService,
    private http: HttpClient,
    private toastr: NGXToastrService
  ) {}

  ngOnInit(): void {
    this.model = this.service.getOthTrxH();

    this.lookupInput.urlJson = "./assets/lookup/PaymentAlloc/lookupPaymentAlloc.json";
    this.lookupInput.genericJson = "./assets/lookup/PaymentAlloc/lookupPaymentAlloc.json";
    this.lookupInput.pagingJson = "./assets/lookup/PaymentAlloc/lookupPaymentAlloc.json";

    // get office
    this.http.post(URLConstant.GetAllRefOffices, {}).subscribe((res: any) => {
      this.ListRefOffice = res.ListRefOffice;
    });
  }

  // 🔥 LOOKUP RESULT MASUK SINI
  onSelectAllocation(event: any) {
    this.formDetail.patchValue({
      AllocationId: event.RefPaymentAllocId,
      AllocationName: event.PaymentAllocName
    });
    console.log('DATA:', event);
  }

  AddDetail(){
    if(this.formDetail.invalid){
      return;
    }

    const val = this.formDetail.value;

    const office = this.ListRefOffice.find(x => x.RefOfficeId == val.RefOfficeId);

    const newData = {
      AllocationId: val.AllocationId,
      AllocationName: val.AllocationName,
      RefOfficeId: val.RefOfficeId,
      OfficeName: office?.OfficeName,
      Amount: val.Amount,
      Description: val.Description
    };

    const tempTotal = this.totalAmount + Number(val.Amount);
    if(tempTotal > this.model.OthTrxAmt){
      alert('Total detail tidak boleh melebihi Transaction Amount');
      return;
    }

    this.listDetail.push(newData);
    this.calculateTotal();

    this.formDetail.reset();
  }

  Delete(index: number){
    this.listDetail.splice(index, 1);
    this.calculateTotal();
  }

  calculateTotal(){
    this.totalAmount = this.listDetail.reduce((sum, x) => sum + Number(x.Amount), 0);
  }

  Submit() {
    if (this.totalAmount > this.model.OthTrxAmt) {
      this.toastr.warningMessage('Total detail harus sama dengan Transaction Amount');
      return;
    }
    
    this.model.ListOthTrxD = this.listDetail.map(e => {
      const dt = new ReqAddOthTrxDObj();
      dt.RefOfficeId = e.RefOfficeId;
      dt.RefPaymentAllocId = e.AllocationId;
      dt.TrxAmt = e.Amount;
      dt.TrxDescr = e.Description;
      return dt;
    });

    this.http.post(URLConstant.AddOthTrx, this.model).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.message);
        this.service.clear();
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.DASHBOARD]);
      }
    );
  }

  Back(){
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.OTH_TRX_H_ADD])
  }
}