import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { OthTrxService } from '../oth-trx.service';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-oth-trx-h-add',
  templateUrl: './oth-trx-h-add.component.html',
  styleUrls: ['./oth-trx-h-add.component.css']
})
export class OthTrxHAddComponent implements OnInit {

  constructor(private fb: FormBuilder, private router: Router, private http: HttpClient, private service: OthTrxService) { }
  
  FormOthTrxH = this.fb.group({
    OthTrxTypeCode: ['', Validators.required],
    RefWopCode: ['', Validators.required],
    OfficeBankAccId: ['', Validators.required],
    OthTrxAmt: ['', Validators.required],
    ValueDate: ['', Validators.required],
    RefNo: ['', Validators.required],
    Notes: ['']
  });

  ListOfficeBankAcc: any[] = [];
  businessDate = new Date();
  model: any;

  ngOnInit(): void {
    this.model = this.service.getOthTrxH();
    this.FormOthTrxH.patchValue({
      OthTrxTypeCode: this.model.OthTrxTypeCode,
      RefWopCode: this.model.RefWopCode,
      OfficeBankAccId: this.model.OfficeBankAccId,
      OthTrxAmt: this.model.OthTrxAmt,
      ValueDate: this.model.ValueDate,
      RefNo: this.model.RefNo,
      Notes: this.model.Notes
    })

    // ambil semua bank account
    this.http.post(URLConstant.GetAllOfficeBankAccountType, {}).subscribe(
      (res: any) => {
        this.ListOfficeBankAcc = res.ListOfficeBankAccountType;
      }
    );

    // reset bank account kalau WOP berubah
    this.FormOthTrxH.controls.RefWopCode.valueChanges.subscribe(() => {
      this.FormOthTrxH.controls.OfficeBankAccId.setValue('');
    });
  }

  get filteredBankAccounts(){
    console.log(this.ListOfficeBankAcc)
    const wop = this.FormOthTrxH.value.RefWopCode;
    return this.ListOfficeBankAcc.filter(x => x.BankAccType === wop);
  }

  Next(){
    if(this.FormOthTrxH.invalid){
      return;
    }

    const valueDate = new Date(this.FormOthTrxH.value.ValueDate);
    if(valueDate > this.businessDate){
      alert('Value Date tidak boleh lebih besar dari business date');
      return;
    }

    // save ke service
    this.service.setOthTrxH(this.FormOthTrxH.value);
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.OTH_TRX_D_ADD])
  }
}
