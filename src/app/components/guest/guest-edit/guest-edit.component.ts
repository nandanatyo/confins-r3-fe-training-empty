import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NGXToastrService } from '../../../shared/services/toastr.service';
import { InputLookupObj } from '../../../shared/model/input-lookup-obj.model';
import { ReqAddEditGuestObj } from '../../../shared/model/guest/req-add-edit-guest-obj.model';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { AdInsConstant } from '../../../shared/AdInstConstant';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-guest-edit',
  templateUrl: './guest-edit.component.html',
  styleUrls: ['./guest-edit.component.css']
})
export class GuestEditComponent implements OnInit {
  ListZipcode: any[];
  lookupInput: InputLookupObj = new InputLookupObj();
  IdNo: any;

  FormGuest = this.fb.group({
    FullName: ['', Validators.required],
    IdNo: ['', Validators.required],
    Email: ['', Validators.required],
    Phone: ['', Validators.required],
    IsVip: [false],
    Zipcode: ['', Validators.required],
    Address: ['', Validators.required],
    Kecamatan: ['', Validators.required],
    Kelurahan: ['', Validators.required],
    City: ['', Validators.required]
  })
  constructor(private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private http: HttpClient,
    private toastr: NGXToastrService) {
    this.route.queryParams.subscribe(params => {
      if (params["IdNo"] != null) {
        this.IdNo = params["IdNo"]
      }
    })  }

  ngOnInit(): void {

    this.lookupInput.urlJson = "./assets/uclookup/Guest/lookupGuest.json";
    this.lookupInput.genericJson = "./assets/uclookup/Guest/lookupGuest.json";
    this.lookupInput.pagingJson = "./assets/uclookup/Guest/lookupGuest.json";


      this.http.post(URLConstant.GetGuestByIdNo, { idNo: this.IdNo }).subscribe(
        (response: any) => {

          this.FormGuest.patchValue({
            FullName: response.FullName,
            IdNo: response.IdNo,
            Email: response.Email,
            Phone: response.Phone,
            IsVip: response.IsVip,
            Zipcode: response.Zipcode,
            Address: response.Address,
            Kecamatan: response.Kecamatan,
            Kelurahan: response.Kelurahan,
            City: response.City
          });
        });

  }

  EditGuest() {
    let reqObj = new ReqAddEditGuestObj();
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


    this.http.post(URLConstant.EditGuest, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.GUEST_PAGING]);
      })
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.GUEST_PAGING])
  }

  GetLookupGuestValue(ev) {
    console.log(ev)
    this.FormGuest.patchValue({
      Zipcode: ev.Zipcode,
      Kecamatan: ev.Kecamatan,
      Kelurahan: ev.Kelurahan,
      City: ev.City
    })
  }
}
