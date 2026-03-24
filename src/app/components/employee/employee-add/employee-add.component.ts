import { Component, OnInit } from '@angular/core';
import { InputLookupObj } from '../../../shared/model/input-lookup-obj.model';
import { FormBuilder, Validators } from '@angular/forms';
import { NGXToastrService } from '@adins/uctemplate/lib/services/toastr.service';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@microsoft/signalr';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { AdInsConstant } from '../../../shared/AdInstConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { URLConstant } from '../../../shared/constant/URLConstant';

@Component({
  selector: 'app-employee-add',
  templateUrl: './employee-add.component.html',
  styleUrls: ['./employee-add.component.css']
})
export class EmployeeAddComponent implements OnInit {
  EmployeeId: number = 0;
  lookupInput: InputLookupObj = new InputLookupObj();


  FormEmployee = this.fb.group({
    EmployeeName: ['', Validators.required],
    IsMarried: [false],
    JoinDt: ['', Validators.required],
    EmployeePhoneNumber: ['', Validators.required],
    Kecamatan: ['', Validators.required],
    Kota: ['', Validators.required],
    KtpNo: ['', Validators.required],
    Gender  : [false],
    EmployeeAddress: ['', Validators.required],
    Zipcode: ['', Validators.required],
    Kelurahan: ['', Validators.required],
    ContractStatus: ['', Validators.required],
  })
    FormGuest: any;
    GuestId: any;


  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private http: HttpClient, private toastr: NGXToastrService) {
    this.route.queryParams.subscribe(params => {
      if (params["EmployeeId"] != null) {
        this.EmployeeId = params["EmployeeId"]
      }
    })

  }

  ngOnInit(): void {
    this.lookupInput.urlJson = "./assets/lookup/Zipcode/lookupZipcode.json";
    this.lookupInput.genericJson = "./assets/lookup/Zipcode/lookupZipcode.json";
    this.lookupInput.pagingJson = "./assets/lookup/Zipcode/lookupZipcode.json";
    if (this.EmployeeId > 0) {
      this.http.post(URLConstant.GetGuestById, { Id: this.EmployeeId }).subscribe(
        (response: any) => {
          this.FormEmployee.patchValue({
            EmployeeName: response.EmployeeFullName,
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
}
