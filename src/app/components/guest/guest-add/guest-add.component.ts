import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { NGXToastrService } from 'app/shared/services/toastr.service';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { AdInsConstant } from 'app/shared/AdInstConstant';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { InputLookupObj } from 'app/shared/model/input-lookup-obj.model';
import { ReqAddEditGuestObj } from 'app/shared/model/guest/ReqAddEditGuestObj';


@Component({
  selector: 'app-guest-add',
  templateUrl: './guest-add.component.html',
  styleUrls: ['./guest-add.component.css']
})
export class GuestAddComponent implements OnInit {
  GuestId: number = 0;
  lookupZipcode: InputLookupObj = new InputLookupObj();

  FormGuest = this.fb.group({
    FullName: ['', Validators.required],
    IdNo: ['', Validators.required],
    Email: ['', [Validators.required, Validators.email]],
    Phone: ['', Validators.required],
    IsVip: [false],
    Address: ['', Validators.required],
    Zipcode: ['', Validators.required],
    Kelurahan: [''],
    Kecamatan: [''],
    City: ['']
  });

  constructor(
    private fb: FormBuilder, 
    private route: ActivatedRoute, 
    private router: Router, 
    private http: HttpClient, 
    private toastr: NGXToastrService
  ) { }

  ngOnInit(): void {
    let paramId = this.route.snapshot.queryParams["GuestId"];
    if (paramId != null) {
      this.GuestId = Number(paramId);
    }

    this.lookupZipcode.urlJson = "./assets/lookup/lookupGuestCode.json";
    this.lookupZipcode.genericJson = "./assets/lookup/lookupGuestCode.json";
    this.lookupZipcode.pagingJson = "./assets/lookup/lookupGuestCode.json";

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
            Zipcode: response.Zipcode,
            Kelurahan: response.Kelurahan,
            Kecamatan: response.Kecamatan,
            City: response.City
          });

          this.lookupZipcode.nameSelect = response.Zipcode;
          this.lookupZipcode.jsonSelect = { Zipcode: response.Zipcode };
        });
    }
  }

  GetLookupZipcodeValue(ev: any) {
    this.FormGuest.patchValue({
      Zipcode: ev.Zipcode,
      Kelurahan: ev.Kelurahan,
      Kecamatan: ev.Kecamatan,
      City: ev.City
    });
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
    reqObj.Zipcode = this.FormGuest.controls.Zipcode.value;
    reqObj.Kelurahan = this.FormGuest.controls.Kelurahan.value;
    reqObj.Kecamatan = this.FormGuest.controls.Kecamatan.value;
    reqObj.City = this.FormGuest.controls.City.value;

    this.http.post(URLConstant.AddEditGuest, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.GUEST_PAGING]); 
      });
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.GUEST_PAGING]);
  }
}