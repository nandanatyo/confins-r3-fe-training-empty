import { Component, OnInit } from "@angular/core";

import { FormBuilder, Validators } from "@angular/forms";

import { ActivatedRoute, Router } from "@angular/router";

import { HttpClient } from "@angular/common/http";

import { NGXToastrService } from "app/shared/services/toastr.service";

import { AdInsHelper } from "app/shared/AdInsHelper";

import { NavigationConstant } from "app/shared/NavigationConstant";

import { URLConstant } from "app/shared/constant/URLConstant";

import { AdInsConstant } from "app/shared/AdInstConstant";

import { InputLookupObj } from "app/shared/model/input-lookup-obj.model";

@Component({
  selector: "app-guest-add",
  templateUrl: "./guest-add.component.html",
  styleUrls: ["./guest-add.component.css"],
})
export class GuestAddComponent implements OnInit {
  GuestId: number = 0;

  lookupZipcode: InputLookupObj = new InputLookupObj();

  FormGuest = this.fb.group({
    FullName: ["", Validators.required],

    Email: ["", [Validators.required, Validators.email]],

    IdNo: ["", [Validators.required, Validators.pattern("^[0-9]+$")]],

    Phone: ["", [Validators.required, Validators.pattern("^[0-9]+$")]],

    IsVip: [false],

    Address: ["", Validators.required],

    Zipcode: ["", Validators.required],

    Kecamatan: ["", Validators.required],

    Kelurahan: ["", Validators.required],

    City: ["", Validators.required],
  });

  constructor(
    private fb: FormBuilder,

    private route: ActivatedRoute,

    private router: Router,

    private http: HttpClient,

    private toastr: NGXToastrService,
  ) {
    this.route.queryParams.subscribe((params) => {
      if (params["GuestId"] != null) {
        this.GuestId = params["GuestId"];
      }
    });
  }

  ngOnInit(): void {
    this.lookupZipcode.urlJson = "./assets/lookup/zipcode/lookupZipcode.json";

    this.lookupZipcode.genericJson =
      "./assets/lookup/zipcode/lookupZipcode.json";

    this.lookupZipcode.pagingJson =
      "./assets/lookup/zipcode/lookupZipcode.json";

    if (this.GuestId > 0) {
      this.http
        .post(URLConstant.GetGuestByGuestId, { Id: this.GuestId })
        .subscribe((response: any) => {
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
            City: response.City,
          });

          this.lookupZipcode.nameSelect = response.Zipcode;
          this.lookupZipcode.jsonSelect = { Zipcode: response.Zipcode };
        });
    }
  }

  AddEditGuest() {
    let reqObj: any = {};

    reqObj.GuestId = this.GuestId;

    reqObj.FullName = this.FormGuest.controls.FullName.value;

    reqObj.Email = this.FormGuest.controls.Email.value;

    reqObj.IdNo = this.FormGuest.controls.IdNo.value;

    reqObj.Phone = this.FormGuest.controls.Phone.value;

    reqObj.IsVip = this.FormGuest.controls.IsVip.value;

    reqObj.Address = this.FormGuest.controls.Address.value;

    reqObj.Zipcode = this.FormGuest.controls.Zipcode.value;

    reqObj.Kecamatan = this.FormGuest.controls.Kecamatan.value;

    reqObj.Kelurahan = this.FormGuest.controls.Kelurahan.value;

    reqObj.City = this.FormGuest.controls.City.value;

    if (this.GuestId > 0) {
      this.http
        .post(URLConstant.EditGuest, reqObj, AdInsConstant.SpinnerOptions)

        .subscribe((response: any) => {
          this.toastr.successMessage(response.Message);

          AdInsHelper.RedirectUrl(this.router, [
            NavigationConstant.GUEST_PAGING,
          ]);
        });
    } else {
      this.http
        .post(URLConstant.AddGuest, reqObj, AdInsConstant.SpinnerOptions)

        .subscribe((response: any) => {
          this.toastr.successMessage(response.Message);

          AdInsHelper.RedirectUrl(this.router, [
            NavigationConstant.GUEST_PAGING,
          ]);
        });
    }
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.GUEST_PAGING]);
  }

  GetLookupZipcodeValue(ev) {
    this.FormGuest.patchValue({
      Zipcode: ev.Zipcode,

      Kecamatan: ev.Kecamatan,

      Kelurahan: ev.Kelurahan,

      City: ev.City,
    });
  }
}
