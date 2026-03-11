import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { AdInsHelper } from "app/shared/AdInsHelper";
import { AdInsConstant } from "app/shared/AdInstConstant";
import { URLConstant } from "app/shared/constant/URLConstant";
import { InputLookupObj } from "app/shared/model/input-lookup-obj.model";
import { ReqAddEditGuestObj } from "app/shared/model/request/req-add-edit-guest-obj.model";
import { NavigationConstant } from "app/shared/NavigationConstant";
import { NGXToastrService } from "app/shared/services/toastr.service";
import { request } from "http";

@Component({
  selector: "app-guest-add",
  templateUrl: "./guest-add.component.html",
  styleUrls: ["./guest-add.component.css"],
})
export class GuestAddComponent implements OnInit {
  IdNo: string = "";
  RequestObj: ReqAddEditGuestObj = new ReqAddEditGuestObj();
  LookupInput: InputLookupObj = new InputLookupObj();

  FormGuest = this.fb.group({
    FullName: ["", Validators.required],
    Email: ["", Validators.required],
    IdNo: ["", Validators.required],
    Phone: ["", Validators.required],
    IsVip: [false],
    Address: ["", Validators.required],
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
      if (params["No"] != null) {
        this.IdNo = params["No"];
      }
    });
  }

  ngOnInit(): void {
    this.LookupInput.urlJson =
      "./assets/uclookup/zipcode/lookupZipcodeQuiz.json";
    this.LookupInput.genericJson =
      "./assets/uclookup/zipcode/lookupZipcodeQuiz.json";
    this.LookupInput.pagingJson =
      "./assets/uclookup/zipcode/lookupZipcodeQuiz.json";
    if (this.IdNo && this.IdNo.trim() !== "") {
      this.http
        .post(URLConstant.GetGuestByIdNo, { Number: this.IdNo })
        .subscribe((res: any) => {
          console.log(res);
          this.FormGuest.patchValue({
            FullName: res.FullName,
            Email: res.Email,
            IdNo: res.IdNo,
            Phone: res.Phone,
            IsVip: res.IsVip,
            Address: res.Address,
            Zipcode: res.Zipcode,
            Kecamatan: res.Kecamatan,
            Kelurahan: res.Kelurahan,
            City: res.City,
          });
          this.LookupInput.idSelect = res.RefZipCodeId;
          this.LookupInput.nameSelect = res.Zipcode;
          this.FormGuest.get("IdNo")?.disable();
        });
    }
    this.FormGuest.get("Kelurahan")?.disable();
    this.FormGuest.get("Kecamatan")?.disable();
    this.FormGuest.get("City")?.disable();
  }

  AddEditGuest() {
    if (this.FormGuest.invalid) {
      console.log(this.FormGuest.controls);
      this.FormGuest.markAllAsTouched();
      return;
    }
    
    this.RequestObj.IdNo = this.IdNo;
    this.RequestObj.FullName = this.FormGuest.controls.FullName.value;
    this.RequestObj.Email = this.FormGuest.controls.Email.value;
    this.RequestObj.IdNo = this.FormGuest.controls.IdNo.value;
    this.RequestObj.Phone = this.FormGuest.controls.Phone.value;
    this.RequestObj.IsVip = this.FormGuest.controls.IsVip.value;
    this.RequestObj.Address = this.FormGuest.controls.Address.value;
    this.RequestObj.Zipcode =
      this.FormGuest.controls.lookupZipcodeQuiz.value.value;
    this.RequestObj.Kecamatan = this.FormGuest.controls.Kecamatan.value;
    this.RequestObj.Kelurahan = this.FormGuest.controls.Kelurahan.value;
    this.RequestObj.City = this.FormGuest.controls.City.value;
    console.log(this.RequestObj);
    let url = "";
    if (this.IdNo && this.IdNo.trim() !== "") {
      url = URLConstant.EditGuest;
    } else {
      url = URLConstant.AddGuest;
    }
    this.http
      .post(url, this.RequestObj, AdInsConstant.SpinnerOptions)
      .subscribe((response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.GUEST_PAGING]);
      });
  }

  GetLookupValue(event: any) {
    this.FormGuest.patchValue({
      Kecamatan: event.Kecamatan,
      Kelurahan: event.Kelurahan,
      City: event.City,
    });
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.GUEST_PAGING]);
  }
}
