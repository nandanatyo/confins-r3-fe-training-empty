import { Component, OnInit } from '@angular/core';
import { InputLookupObj } from '../../../shared/model/input-lookup-obj.model';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonConstant } from 'app/shared/constant/CommonConstant';
import { NGXToastrService } from 'app/shared/services/toastr.service';
import { formatDate } from '@angular/common';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { AdInsConstant } from '../../../shared/AdInstConstant';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { ReqAddEditGuestObj } from '../../../shared/model/guest/ReqAddEditObj.model';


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
    Email: ['', Validators.required],
    Phone: ['', Validators.required],
    Address: ['', Validators.required],
    IsVip: [false],
    Zipcode: ['', Validators.required],
    Kecamatan: ['', Validators.required],
    Kelurahan: ['', Validators.required],
    City: ['', Validators.required],
  })


  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private http: HttpClient, private toastr: NGXToastrService) {
    this.route.queryParams.subscribe(params => {
      if (params["GuestId"] != null) {
        this.GuestId = params["GuestId"]
      }
    })

  }

  ngOnInit(): void {
    this.lookupInput.urlJson = "./assets/lookup/Zipcode/lookupZipcode.json";
    this.lookupInput.genericJson = "./assets/lookup/Zipcode/lookupZipcode.json";
    this.lookupInput.pagingJson = "./assets/lookup/Zipcode/lookupZipcode.json";
    if (this.GuestId > 0) {
      this.http.post(URLConstant.GetGuestById, { Id: this.GuestId }).subscribe(
        (response: any) => {
          this.FormGuest.patchValue({
            FullName: response.FullName,
            Email: response.Email,
            IdNo: response.IdNo,
            Phone: response.Phone,
            IsVip: response.IsVip,
            Address: response.Address,
            Zipcode: response.Zipcode,
            Kelurahan: response.Kelurahan,
            Kecamatan: response.Kecamatan,
            City: response.City
          })
        })
    }

  }

  AddEditGuest() {
    let reqObj = new ReqAddEditGuestObj();
    reqObj.GuestId = this.GuestId;
    reqObj.FullName = this.FormGuest.controls.FullName.value;
    reqObj.Email = this.FormGuest.controls.Email.value;
    reqObj.Phone = this.FormGuest.controls.Phone.value;
    reqObj.Kecamatan = this.FormGuest.controls.Kecamatan.value;
    reqObj.Kelurahan = this.FormGuest.controls.Kelurahan.value;
    reqObj.City = this.FormGuest.controls.City.value;
    reqObj.IdNo = this.FormGuest.controls.IdNo.value;
    reqObj.Zipcode = this.FormGuest.controls.Zipcode.value;
    reqObj.IsVip = this.FormGuest.controls.IsVip.value;
    reqObj.Address = this.FormGuest.controls.Address.value;



    this.http.post(URLConstant.AddAndEditGuest, reqObj, AdInsConstant.SpinnerOptions).subscribe(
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

  GetLookupZipcodeValue(ev) {
    console.log(ev)
    this.FormGuest.patchValue({
      Zipcode: ev.Zipcode,
      Kecamatan: ev.Kecamatan,
      Kelurahan: ev.Kelurahan,
      City: ev.City
    })
  }

}
