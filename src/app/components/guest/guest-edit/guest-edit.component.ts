import { Component, OnInit } from '@angular/core';
import { InputLookupObj } from '../../../shared/model/input-lookup-obj.model';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NGXToastrService } from '../../../shared/services/toastr.service';
import { HttpClient } from '@angular/common/http';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { AdInsConstant } from '../../../shared/AdInstConstant';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { ReqAddEditGuestObj } from '../../../shared/model/guest/ReqAddEditGuestObj.model';

@Component({
  selector: 'app-guest-edit',
  templateUrl: './guest-edit.component.html',
  styleUrls: ['./guest-edit.component.css']
})
export class GuestEditComponent implements OnInit {
  GuestId: number = 0;
  ListZipCodes: any[];
  lookupInput: InputLookupObj = new InputLookupObj();

  FormGuest = this.fb.group({
    FullName: ['', Validators.required],
    IdNo: ['', Validators.required],
    Email: ['', Validators.required],
    Phone: ['', Validators.required],
    IsVIP: [false],
    Address: ['', Validators.required],
    ZipCode: ['', Validators.required],
    Kecamatan: ['', Validators.required],
    Kelurahan: ['', Validators.required],
    City: ['', Validators.required],
  })
  constructor(private fb: FormBuilder, private route: ActivatedRoute,
    private toastr: NGXToastrService, private http: HttpClient,
    private router: Router) {
    this.route.queryParams.subscribe(params => {
      if (params["GuestId"] != null) {
        this.GuestId = params["GuestId"]
      }
    })
  }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRefZipCode, {}).subscribe(
      (response: any) => {
        this.ListZipCodes = response.ListZipCode;
      }
    );

    this.lookupInput.urlJson = "./assets/lookup/lookupRefZipcode.json"
    this.lookupInput.genericJson = "./assets/lookup/lookupRefZipcode.json"
    this.lookupInput.pagingJson = "./assets/lookup/lookupRefZipcode.json"

    if (this.GuestId > 0) {
      this.http.post(URLConstant.GetGuestByGuestIdLocalHost, { Id: this.GuestId }).subscribe(
        (response: any) => {
          this.FormGuest.patchValue({
            FullName: response.FullName,
            IdNo: response.IdNo,
            Email: response.Email,
            Phone: response.Phone,
            IsVIP: response.IsVip,
            Address: response.Address,
            ZipCode: response.ZipCode,
            Kecamatan: response.Kecamatan,
            Kelurahan: response.Kelurahan,
            City: response.City,
          })
          this.lookupInput.nameSelect = response.ZipCode;
        }
      )
    }
  }

  EditGuest() {
    let reqObj = new ReqAddEditGuestObj();
    reqObj.GuestId = this.GuestId;
    reqObj.FullName = this.FormGuest.controls.FullName.value;
    reqObj.Email = this.FormGuest.controls.Email.value;
    reqObj.Phone = this.FormGuest.controls.Phone.value;
    reqObj.IdNo = this.FormGuest.controls.IdNo.value;
    reqObj.IsVIP = this.FormGuest.controls.IsVIP.value;
    reqObj.Address = this.FormGuest.controls.Address.value;
    reqObj.ZipCode = this.FormGuest.controls.ZipCode.value;
    reqObj.Kelurahan = this.FormGuest.controls.Kelurahan.value;
    reqObj.Kecamatan = this.FormGuest.controls.Kecamatan.value;
    reqObj.City = this.FormGuest.controls.City.value;

    this.http.post(URLConstant.EditGuest, reqObj, AdInsConstant.SpinnerOptions).subscribe(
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
