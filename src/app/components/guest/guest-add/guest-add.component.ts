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
  selector: 'app-guest-add',
  templateUrl: './guest-add.component.html',
  styleUrls: ['./guest-add.component.css']
})
export class GuestAddComponent implements OnInit {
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

    // * Edit logic here
  }

  //UpdateValidationIdNo(ev) {
  //  let index = this.ListIdentityTypes.findIndex(x => x.RefIdentityTypeId == ev.target.value);
  //  this.FormCustomer.controls.IdNo.clearValidators();
  //  this.FormCustomer.controls.IdNo.setValidators([Validators.required, Validators.pattern("^[0-9]+$")]);

  //  if (this.ListIdentityTypes[index].IdentityTypeCode == CommonConstant.MrIdTypeCodeEKTP) {
  //    this.FormCustomer.controls.IdNo.addValidators([Validators.minLength(16), Validators.maxLength(16)])
  //  }

  //  this.FormCustomer.controls.IdNo.updateValueAndValidity();
  //}

  AddGuest() {
    let reqObj = new ReqAddEditGuestObj();
    //reqObj.CustId = this.CustId;
    //reqObj.CustFullName = this.FormCustomer.controls.CustFullName.value;
    //reqObj.Dob = this.FormCustomer.controls.DOB.value;
    //reqObj.BankName = this.FormCustomer.controls.BankName.value;
    //reqObj.BankBranch = this.FormCustomer.controls.BankBranch.value;
    //reqObj.BankAccountNo = this.FormCustomer.controls.BankAccNo.value;
    //reqObj.IdNo = this.FormCustomer.controls.IdNo.value;
    //reqObj.Gender = this.FormCustomer.controls.Gender.value;
    //reqObj.IsMarried = this.FormCustomer.controls.IsMarried.value;
    //reqObj.RefIdentityTypeId = this.FormCustomer.controls.RefIdentityTypeId.value;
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

    this.http.post(URLConstant.AddGuest, reqObj, AdInsConstant.SpinnerOptions).subscribe(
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
