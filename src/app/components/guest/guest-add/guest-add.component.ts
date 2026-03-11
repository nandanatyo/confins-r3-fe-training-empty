import { Component, OnInit } from '@angular/core';
import { CommonConstant } from 'app/shared/constant/CommonConstant';
import { NGXToastrService } from 'app/shared/services/toastr.service';
import { formatDate } from '@angular/common';
import { FormArray, Validators, FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { AdInsConstant } from 'app/shared/AdInstConstant';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { InputLookupObj } from 'app/shared/model/input-lookup-obj.model';
import { ReqAddEditGuestObj } from 'app/shared/model/guest/req-add-edit-guest-obj.model';
import e, { response } from 'express';

@Component({
  selector: 'app-guest-add',
  templateUrl: './guest-add.component.html',
  styleUrls: ['./guest-add.component.css']
})
export class GuestAddComponent implements OnInit {
  GuestId: number = 0;
  lookupInput: InputLookupObj = new InputLookupObj();

  FormGuest = this.fb.group(
    {
      FullName: ['', Validators.required],
      Email: ['', Validators.required],
      IdNo: ['', Validators.required],
      Phone: ['', Validators.required],
      Vip: [false],
      Address: ['', Validators.required],
      Zipcode: ['', Validators.required],
      Kecamatan: ['', Validators.required],
      Kelurahan: ['', Validators.required],
      City: ['', Validators.required]
    }
  )

  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private http: HttpClient, private toastr: NGXToastrService) {
    this.route.queryParams.subscribe(params => {
      if (params["GuestId"] != null) {
        this.GuestId = params["GuestId"]
      }
    })
  }

  ngOnInit(): void {
    this.lookupInput.urlJson = "./assets/lookup/lookUpZipcode/lookUpZipcode.json";
    this.lookupInput.genericJson = "./assets/lookup/lookUpZipcode/lookUpZipcode.json";
    this.lookupInput.pagingJson = "./assets/lookup/lookUpZipcode/lookUpZipcode.json";

    if (this.GuestId > 0) {
      this.http.post(URLConstant.GetGuestByGuestId, { Id: this.GuestId }).subscribe(
        (response: any) => {
          this.FormGuest.patchValue({
            FullName: response.FullName,
            Email: response.Email,
            IdNo: response.IdNo,
            Phone: response.Phone,
            IsVip: response.IsVip,
            Address: response.Address,
            Zipcode: response.Zipcode,
            Kecamatan: response.Kecamatan,
            Kelurahan: response.Kelurahan,
            City: response.City
          })
          this.lookupInput.nameSelect = response.Zipcode
        }
      )
    }
  }

  UpdateValidationIdNo(ev) {
    this.FormGuest.controls.IdNo.clearValidators();
    this.FormGuest.controls.IdNo.setValidators([Validators.required, Validators.pattern("^[0-9]+$")]);
    this.FormGuest.controls.IdNo.updateValueAndValidity();
  }

  AddEditGuest(){
    let reqObj = new ReqAddEditGuestObj();
    reqObj.GuestId = this.GuestId;
    reqObj.FullName = this.FormGuest.controls.FullName.value;
    reqObj.Email = this.FormGuest.controls.Email.value;
    reqObj.IdNo = this.FormGuest.controls.IdNo.value;
    reqObj.Phone = this.FormGuest.controls.Phone.value;
    reqObj.IsVip = this.FormGuest.controls.Vip.value;
    reqObj.Address = this.FormGuest.controls.Address.value;
    reqObj.Zipcode = this.FormGuest.controls.Zipcode.value;
    reqObj.Kecamatan = this.FormGuest.controls.Kecamatan.value;
    reqObj.Kelurahan = this.FormGuest.controls.Kelurahan.value;
    reqObj.City = this.FormGuest.controls.City.value;

    this.http.post(URLConstant.AddEditGuest, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response:any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.GUEST_PAGING]);
      }
    )
  }

  BackToPaging(){
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.GUEST_PAGING])
  }

  Check(){
    const invalid = [];
    const controls = this.FormGuest.controls;
    for (const name in controls) {
      if (controls[name].invalid) {
        invalid.push(name);
      }
    }
    console.log(invalid);
    console.log(this.FormGuest);
  }

  GetLookupZipcodeValue(ev){
    console.log(ev)
    this.FormGuest.patchValue(
      {
        Zipcode: ev.RefZipcode,
        Kecamatan: ev.RefKecamatan,
        Kelurahan: ev.RefKelurahan,
        City: ev.RefCity
      }
    )
  }

}
