import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { AdInsConstant } from 'app/shared/AdInstConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { ReqAddEditGuestObj } from 'app/shared/model/guest/ReqAddEditGuestObj.model';
import { InputLookupObj } from 'app/shared/model/input-lookup-obj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { NGXToastrService } from 'app/shared/services/toastr.service';

@Component({
  selector: 'app-guest-add',
  templateUrl: './guest-add.component.html',
  styleUrls: ['./guest-add.component.css']
})
export class GuestAddComponent implements OnInit {
  GuestId: number = 0;
  lookupInput: InputLookupObj = new InputLookupObj();

  FormGuest = this.fb.group({
    FullName: ['', Validators.required],
    IdNo: ['', Validators.required],
    Phone: ['', Validators.required],
    Email: ['', Validators.required],
    Address: ['', Validators.required],
    ZipCode: ['', Validators.required],
    Kecamatan: ['', Validators.required],
    Kelurahan: ['', Validators.required],
    City: ['', Validators.required],
    IsVip: [false],
  })
  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private http: HttpClient, private toastr: NGXToastrService) {
    this.route.queryParams.subscribe(params => {
      if (params["GuestId"] != null) {
        this.GuestId = params["GuestId"];
      }
    })
  }

  ngOnInit(): void {
    this.lookupInput.urlJson = "./assets/lookup/zipcode/lookupZipcode.json";
    this.lookupInput.genericJson = "./assets/lookup/zipcode/lookupZipcode.json";
    this.lookupInput.pagingJson = "./assets/lookup/zipcode/lookupZipcode.json";

    if (this.GuestId > 0) {
      this.http.post(URLConstant.GetGuestByGuestId, { Id: this.GuestId }).subscribe(
        (response: any) => {
          this.FormGuest.patchValue({
            FullName: response.FullName,
            IdNo: response.IdNo,
            Phone: response.Phone,
            Email: response.Email,
            Address: response.Address,
            ZipCode: response.ZipCode,
            Kecamatan: response.Kecamatan,
            Kelurahan: response.Kelurahan,
            City: response.City,
            IsVip: response.IsVip
          });
        })
    }
  }

  UpdateValidationIdNo(ev) {
    this.FormGuest.controls.IdNo.clearValidators();
    this.FormGuest.controls.IdNo.setValidators([Validators.required, Validators.pattern("^[0-9]+$")]);

    this.FormGuest.controls.IdNo.updateValueAndValidity();
  }
  UpdateValidationPhone(ev) {
    this.FormGuest.controls.Phone.clearValidators();
    this.FormGuest.controls.Phone.setValidators([Validators.required, Validators.pattern("^[0-9]+$")]);

    this.FormGuest.controls.Phone.updateValueAndValidity();
  }
  UpdateValidationEmail(ev) {
    this.FormGuest.controls.Email.clearValidators();
    this.FormGuest.controls.Email.setValidators([Validators.required, Validators.email]);

    this.FormGuest.controls.Email.updateValueAndValidity();
  }

  AddEditGuest() {
    let reqObj = new ReqAddEditGuestObj();
    reqObj.GuestId = this.GuestId;
    reqObj.FullName = this.FormGuest.controls.FullName.value;
    reqObj.IdNo = this.FormGuest.controls.IdNo.value;
    reqObj.Phone = this.FormGuest.controls.Phone.value;
    reqObj.Email = this.FormGuest.controls.Email.value;
    reqObj.Address = this.FormGuest.controls.Address.value;
    reqObj.ZipCode = this.FormGuest.controls.ZipCode.value;
    reqObj.Kecamatan = this.FormGuest.controls.Kecamatan.value;
    reqObj.Kelurahan = this.FormGuest.controls.Kelurahan.value;
    reqObj.City = this.FormGuest.controls.City.value;
    reqObj.IsVip = this.FormGuest.controls.IsVip.value;

    if (this.GuestId > 0) {
      this.http.post(URLConstant.UpdGuest, reqObj, AdInsConstant.SpinnerOptions).subscribe(
        (response: any) => {
          this.toastr.successMessage(response.Message);
          AdInsHelper.RedirectUrl(this.router, [NavigationConstant.GUEST_PAGING]);
        })
    } else {
      this.http.post(URLConstant.AddGuest, reqObj, AdInsConstant.SpinnerOptions).subscribe(
        (response: any) => {
          this.toastr.successMessage(response.Message);
          AdInsHelper.RedirectUrl(this.router, [NavigationConstant.GUEST_PAGING]);
        })
    }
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

  GetLookupZipcodeValue(ev) {
    console.log(ev)
    this.FormGuest.patchValue({
      ZipCode: ev.ZipCode,
      Kecamatan: ev.Kecamatan,
      Kelurahan: ev.Kelurahan,
      City: ev.City
    })
  }
}
