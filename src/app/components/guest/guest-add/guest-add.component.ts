import { Component, OnInit } from '@angular/core';
import { NGXToastrService } from 'app/shared/services/toastr.service';
import { Validators, FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { AdInsConstant } from 'app/shared/AdInstConstant';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { InputLookupObj } from '../../../shared/model/input-lookup-obj.model';
import { ReqAddEditGuestObj } from '../../../shared/model/guest/req-add-edit-guest-obj.model';

@Component({
  selector: 'app-guest-add',
  templateUrl: './guest-add.component.html'
})
export class GuestAddComponent implements OnInit {
  GuestId: number = 0;
  mode: string = "add";

  FormGuest = this.fb.group({
    GuestId: [0],
    FullName: ['', Validators.required],
    Email: ['', [Validators.required, Validators.email]],
    IdNo: ['', Validators.required],
    Phone: ['', Validators.required],
    IsVip: [false],
    Address: ['', Validators.required],
    City: ['', Validators.required],
    Zipcode: ['', Validators.required],
    Kecamatan: ['', Validators.required],
    Kelurahan: ['', Validators.required]
  })

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService
  ) {
    this.route.queryParams.subscribe(params => {
      if (params["GuestId"] != null) {
        this.GuestId = params["GuestId"];
      }
      if (params["mode"] != null) {
        this.mode = params["mode"];
      }
    })
  }

  lookupInput: InputLookupObj = new InputLookupObj();

  ngOnInit(): void {
    this.lookupInput.urlJson = "./assets/lookup/lookupZipcode.json";
    this.lookupInput.genericJson = "./assets/lookup/lookupZipcode.json";
    this.lookupInput.pagingJson = "./assets/lookup/lookupZipcode.json";

    if (this.GuestId > 0) {
      this.http.post(URLConstant.GetGuestByGuestId, { Id: this.GuestId }).subscribe(
        (response: any) => {
          this.FormGuest.patchValue({
            ...response
          });

          this.lookupInput.nameSelect = response.Zipcode;
        }
      )
    }
  }

  SaveGuest() {
    if (this.FormGuest.invalid) {
      this.toastr.warningMessage("Please check your input.");
      return;
    }

    let reqObj: ReqAddEditGuestObj = new ReqAddEditGuestObj();

    const formValue = this.FormGuest.getRawValue();
    reqObj.GuestId = this.GuestId;
    reqObj.FullName = formValue.FullName;
    reqObj.Email = formValue.Email;
    reqObj.IdNo = formValue.IdNo;
    reqObj.Phone = formValue.Phone;
    reqObj.IsVip = formValue.IsVip;
    reqObj.Address = formValue.Address;
    reqObj.Zipcode = formValue.Zipcode;
    reqObj.Kelurahan = formValue.Kelurahan;
    reqObj.Kecamatan = formValue.Kecamatan;
    reqObj.City = formValue.City;

    let url = this.GuestId > 0 ? URLConstant.EditGuest : URLConstant.AddGuest;

    this.http.post(url, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        this.BackToPaging();
      }
    );
  }

  GetLookupZipcodeValue(ev) {
    this.FormGuest.patchValue({
      Zipcode: ev.Zipcode,
      Kecamatan: ev.Kecamatan,
      Kelurahan: ev.Kelurahan,
      City: ev.City
    });
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.GUEST_PAGING]);
  }
}
