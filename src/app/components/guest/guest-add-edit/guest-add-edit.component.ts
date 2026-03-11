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
import { ReqAddEditGuestObj } from 'app/shared/model/guest/req-add-edit-guest-obj.model';
import { InputLookupObj } from 'app/shared/model/input-lookup-obj.model';
import { AddressService } from 'app/shared/services/custAddr.service';
 
@Component({
  selector: 'app-guest-add-edit',
  templateUrl: './guest-add-edit.component.html',
  styleUrls: ['./guest-add-edit.component.css']
})
export class GuestAddEditComponent implements OnInit {
  GuestId: number = 0;
  ListRefZipCodes: any[];
  lookupInput: InputLookupObj = new InputLookupObj();
 
  FormGuest = this.fb.group({
    FullName: ['', Validators.required],
    Email: ['', Validators.required],
    IdNo: ['', Validators.required],
    Phone: ['', Validators.required],
    IsVip: [false],
    Address: ['', Validators.required],
    ZipCode: ['', Validators.required],
    Kecamatan: ['',Validators.required],
    Kelurahan: ['', Validators.required],
    City: ['', Validators.required]
  })
 
 
  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private http: HttpClient, private toastr: NGXToastrService) {
    this.route.queryParams.subscribe(params => {
      if (params["GuestId"] != null) {
        this.GuestId = params["GuestId"]
      }
    })
 
  }
 
 
  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRefZipCode, {}).subscribe(
      (response: any) => {
        this.ListRefZipCodes = response.ListZipCode;
      })
 
    this.lookupInput.urlJson = "./assets/lookup/RefZipCode/lookupRefZipCode.json";
    this.lookupInput.genericJson = "./assets/lookup/RefZipCode/lookupRefZipCode.json";
    this.lookupInput.pagingJson = "./assets/lookup/RefZipCode/lookupRefZipCode.json";
     
    if (this.GuestId > 0) {
      this.http.post(URLConstant.GetGuestByGuestId, { Id: this.GuestId }).subscribe(
        (response: any) => {
          this.FormGuest.patchValue({
            FullName: response.FullName,
            IdNo: response.IdNo,
            Email: response.Email,
            Phone: response.Phone,
            IsVip: response.IsVip,
            Address: response.Address,
            ZipCode: response.Zipcode,
            Kelurahan: response.Kelurahan,
            Kecamatan: response.Kecamatan,
            City: response.City
          })
        })
    }

  }
 
  UpdateValidationIdNo(ev) {
    let index = this.ListRefZipCodes.findIndex(x => x.RefZipCodeId == ev.target.value);
    this.FormGuest.controls.IdNo.clearValidators();
    this.FormGuest.controls.IdNo.setValidators([Validators.required, Validators.pattern("^[0-9]+$")]);
     this.FormGuest.controls.IdNo.updateValueAndValidity();
  }
 
  AddEditGuest() {
    let reqObj = new ReqAddEditGuestObj();
    reqObj.GuestId = this.GuestId;
    reqObj.FullName = this.FormGuest.controls.FullName.value;
    reqObj.Email = this.FormGuest.controls.Email.value;
    reqObj.IdNo = this.FormGuest.controls.IdNo.value;
    reqObj.Phone= this.FormGuest.controls.Phone.value;
    reqObj.IsVip= this.FormGuest.controls.IsVip.value;
    reqObj.Address= this.FormGuest.controls.Address.value;
    reqObj.ZipCode = this.FormGuest.controls.ZipCode.value;
    reqObj.Kecamatan = this.FormGuest.controls.Kecamatan.value;
    reqObj.Kelurahan= this.FormGuest.controls.Kelurahan.value;
    reqObj.City = this.FormGuest.controls.City.value;


    this.http.post(URLConstant.AddEditGuest, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.GUEST_PAGING]);
      })
  }
 
  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.GUEST_PAGING])
  }
 
  Check() {
    const invalid = [];
    const controls = this.FormGuest.controls;
    for (const name in controls) {
      if (controls[name].invalid) {
        invalid.push(name);
      }
    }
 
    console.log(invalid)
    console.log(this.FormGuest)
 
  }
 
  GetLookupZipCodeValue(ev) {
    console.log(ev)
    this.FormGuest.patchValue({
      ZipCode: ev.ZipCode,
      Kelurahan: ev.Kelurahan,
      Kecamatan: ev.Kecamatan,
      City: ev.City,
    })
  }
  
}
 