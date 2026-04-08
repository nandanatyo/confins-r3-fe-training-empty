import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { OthTrxService } from '../oth-trx.service';
import { AdInsConstant } from 'app/shared/AdInstConstant';
import { NGXToastrService } from 'app/shared/services/toastr.service';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { InputLookupObj } from 'app/shared/model/input-lookup-obj.model';
import { ReqAddOthTrxDObj } from 'app/shared/model/oth-trx/req-add-oth-trx-d-obj.model';
import { ReqAddOthTrxHObj } from 'app/shared/model/oth-trx/req-add-oth-trx-h-obj.model';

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

  FormOthTrxD = this.fb.group({
    DetailList: this.fb.array([])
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

    this.lookupInput.urlJson = "./assets/lookup/lookupPaymentAlloc.json";
    this.lookupInput.genericJson = "./assets/lookup/lookupPaymentAlloc.json";
    this.lookupInput.pagingJson = "./assets/lookup/lookupPaymentAlloc.json";

    // get office
    this.http.post(URLConstant.GetAllRefOffices, {}).subscribe((res: any) => {
      this.ListRefOffice = res.ListRefOffice;
    });
  }

  // 🔥 LOOKUP RESULT MASUK SINI
  onSelectAllocation(event: any, index: number) {
    const row = this.GetDetailList.at(index);
    row.patchValue({
      AllocationId: event.RefPaymentAllocId,
      AllocationName: event.PaymentAllocName
    });

    console.log('ROW:', index);
    console.log('DATA:', event);
  }

  AddDetail(){
    const fg = this.fb.group({
      lookupPaymentAlloc: [''],
      AllocationId: ['', Validators.required],
      AllocationName: ['', Validators.required],
      RefOfficeId: ['', Validators.required],
      Amount: [0, Validators.required],
      Description: ['']
    });

    this.GetDetailList.push(fg);

    this.calculateTotal();
  }

  get GetDetailList(): FormArray{
    return this.FormOthTrxD.get('DetailList') as FormArray;
  }

  DeleteFormArray(index: number){
    this.GetDetailList.removeAt(index);
    this.calculateTotal();
  }

  calculateTotal(){
    this.totalAmount = this.GetDetailList.controls
      .reduce((sum: number, x:any) => sum + Number(x.value.Amount), 0);
  }

  Submit() {
    if (this.totalAmount !== this.model.OthTrxAmt) {
      this.toastr.warningMessage('Total detail harus sama dengan Transaction Amount');
      return;
    }

    // Ambil data dari FormArray, bukan listDetail yang kosong
    const rawData = this.GetDetailList.value;
    
    this.model.ListOthTrxD = rawData.map(e => {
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