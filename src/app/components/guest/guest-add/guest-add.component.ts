import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { HttpClient } from '@angular/common/http';
import { InputLookupObj } from '../../../shared/model/input-lookup-obj.model';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { ReqAddEditGuestObj } from '../../../shared/model/guest/req-add-edit-guest-obj.model';
import { AdInsConstant } from '../../../shared/AdInstConstant';
import { NGXToastrService } from '../../../shared/services/toastr.service';

@Component({
  selector: 'app-guest-add',
  templateUrl: './guest-add.component.html',
  styleUrls: ['./guest-add.component.css']
})
export class GuestAddComponent implements OnInit {
  ListZipcode: any[];
  lookupInput: InputLookupObj = new InputLookupObj();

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
  private toastr: NGXToastrService) { }

  ngOnInit(): void {
    //this.http.post(URLConstant.GetAllZipcode, {}).subscribe(
    //  (response: any) => {
    //    this.ListZipcode = response.ListZipcodeObj
    //  }
    //)

    this.lookupInput.urlJson = "./assets/uclookup/Guest/lookupGuest.json";
    this.lookupInput.genericJson = "./assets/uclookup/Guest/lookupGuest.json";
    this.lookupInput.pagingJson = "./assets/uclookup/Guest/lookupGuest.json";
  }
  
  AddGuest() {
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


    this.http.post(URLConstant.AddGuest, reqObj, AdInsConstant.SpinnerOptions).subscribe(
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
