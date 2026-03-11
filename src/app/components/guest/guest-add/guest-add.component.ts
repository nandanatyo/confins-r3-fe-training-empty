import { Component, OnInit } from "@angular/core";
import { NGXToastrService } from "app/shared/services/toastr.service";
import { FormBuilder, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { HttpClient } from "@angular/common/http";
import { AdInsHelper } from "app/shared/AdInsHelper";
import { AdInsConstant } from "app/shared/AdInstConstant";
import { NavigationConstant } from "app/shared/NavigationConstant";
import { URLConstant } from "app/shared/constant/URLConstant";
import { ReqAddEditGuestObj } from "app/shared/model/guest/req-add-edit-guest-obj.model";
import { InputLookupObj } from "app/shared/model/input-lookup-obj.model";

@Component({
  selector: "app-guest-add",
  templateUrl: "./guest-add.component.html",
  styleUrls: ["./guest-add.component.css"],
})
export class GuestAddComponent implements OnInit {
  GuestId: number = 0;

  lookupInput: InputLookupObj = new InputLookupObj();

  FormGuest = this.fb.group({
    FullName: ["", Validators.required],
    IdNo: ["", Validators.required],
    Email: ["", Validators.required],
    Phone: ["", Validators.required],
    IsVip: [false],
    Address: ["", Validators.required],
    ZipCode: ["", Validators.required],
    Kelurahan: ["", Validators.required],
    Kecamatan: ["", Validators.required],
    City: ["", Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService
  ) {
    this.route.queryParams.subscribe((params) => {
      if (params["GuestId"] != null) {
        this.GuestId = params["GuestId"];
      }
    });
  }

  ngOnInit(): void {

    this.lookupInput.urlJson = "./assets/lookup/lookupAddress.json";
    this.lookupInput.genericJson = "./assets/lookup/lookupAddress.json";
    this.lookupInput.pagingJson = "./assets/lookup/lookupAddress.json";

    if (this.GuestId > 0) {
      this.http
        .post(URLConstant.GetGuestById, { id: this.GuestId })
        .subscribe((response: any) => {
          this.FormGuest.patchValue({
            FullName: response.FullName,
            IdNo: response.IdNo,
            Email: response.Email,
            Phone: response.Phone,
            IsVip: response.IsVip,
            Address: response.Address,
            ZipCode: response.ZipCode,
            Kelurahan: response.Kelurahan,
            Kecamatan: response.Kecamatan,
            City: response.City,
          });
        });
    }
  }

  AddEditGuest() {
    let reqObj = new ReqAddEditGuestObj();

    reqObj.GuestId = this.GuestId;
    reqObj.FullName = this.FormGuest.controls.FullName.value;
    reqObj.IdNo = this.FormGuest.controls.IdNo.value;
    reqObj.Email = this.FormGuest.controls.Email.value;
    reqObj.Phone = this.FormGuest.controls.Phone.value;
    reqObj.IsVip = this.FormGuest.controls.IsVip.value;
    reqObj.Address = this.FormGuest.controls.Address.value;
    reqObj.ZipCode = this.FormGuest.controls.ZipCode.value;
    reqObj.Kelurahan = this.FormGuest.controls.Kelurahan.value;
    reqObj.Kecamatan = this.FormGuest.controls.Kecamatan.value;
    reqObj.City = this.FormGuest.controls.City.value;

    let url = this.GuestId > 0 ? URLConstant.EditGuest : URLConstant.AddGuest;

    this.http
      .post(url, reqObj, AdInsConstant.SpinnerOptions)
      .subscribe((response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [
          NavigationConstant.GUEST_PAGING,
        ]);
      });
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [
      NavigationConstant.GUEST_PAGING,
    ]);
  }

  GetZipCodeLookupValue(ev) {
    this.FormGuest.patchValue({
      ZipCode: ev.ZipCode,
      Kelurahan: ev.Kelurahan,
      Kecamatan: ev.Kecamatan,
      City: ev.City
    });
  }

}