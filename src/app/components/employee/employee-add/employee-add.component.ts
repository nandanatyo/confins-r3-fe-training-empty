//import { Component, OnInit } from '@angular/core';
//import { InputLookupObj } from '../../../shared/model/input-lookup-obj.model';
//import { FormArray, FormBuilder, Validators } from '@angular/forms';
//import { ActivatedRoute, Router } from '@angular/router';
//import { AdInsHelper } from '../../../shared/AdInsHelper';
//import { AdInsConstant } from '../../../shared/AdInstConstant';
//import { NavigationConstant } from '../../../shared/NavigationConstant';
//import { URLConstant } from '../../../shared/constant/URLConstant';
//import { HttpClient } from '@angular/common/http';
//import { ReqAddEditEmployeeObj } from '../../../shared/model/employee/ReqAddEditEmployeeObj.model';
//import { NGXToastrService } from '../../../shared/services/toastr.service';
//import { ReqEmployeeFamilyObj } from '../../../shared/model/employee/ReqEmployeeFamilyObj.model';
//import { ReqListEmployeeFamilyObj } from '../../../shared/model/employee/ReqListEmployeeFamilyObj.model'; // ✅ ADD THIS

//@Component({
//  selector: 'app-employee-add',
//  templateUrl: './employee-add.component.html',
//  styleUrls: ['./employee-add.component.css']
//})
//export class EmployeeAddComponent implements OnInit {

//  EmployeeId: number = 0;
//  lookupInput: InputLookupObj = new InputLookupObj();

//  FormEmployee = this.fb.group({
//    EmployeeCode: [''],
//    EmployeeName: ['', Validators.required],
//    IsMarried: [false],
//    JoinDt: ['', Validators.required],
//    EmployeePhoneNumber: ['', Validators.required],
//    Kecamatan: [''],
//    Kota: [''],
//    KtpNo: ['', Validators.required],
//    Gender: ['', Validators.required],
//    EmployeeAddress: ['', Validators.required],
//    RefZipcodeId: ['', Validators.required],
//    Kelurahan: [''],
//    EmployeeStatus: [''],
//    ContractStatus: ['', Validators.required],
//    AssignedStatus: [''],
//    OfficeName: ['-'],

//    FamilyList: this.fb.array([])
//  })

//  constructor(
//    private fb: FormBuilder,
//    private route: ActivatedRoute,
//    private router: Router,
//    private http: HttpClient,
//    private toastr: NGXToastrService
//  ) {
//    this.route.queryParams.subscribe(params => {
//      if (params["EmployeeId"] != null) {
//        this.EmployeeId = params["EmployeeId"]
//      }
//    })
//  }

//  ngOnInit(): void {
//    this.lookupInput.urlJson = "./assets/lookup/Zipcode/lookupZipcode.json";
//    this.lookupInput.genericJson = "./assets/lookup/Zipcode/lookupZipcode.json";
//    this.lookupInput.pagingJson = "./assets/lookup/Zipcode/lookupZipcode.json";

//    if (this.EmployeeId > 0) {
//      this.http.post(URLConstant.GetEmployeeByEmployeeId, { Id: this.EmployeeId }).subscribe(
//        (response: any) => {

//          this.FormEmployee.patchValue({
//            EmployeeCode: response.EmployeeCode,
//            EmployeeName: response.EmployeeName,
//            IsMarried: response.IsMarried,
//            JoinDt: response.JoinDt,
//            EmployeePhoneNumber: response.EmployeePhoneNumber,
//            Kecamatan: response.Kecamatan,
//            Kota: response.Kota,
//            KtpNo: response.KtpNo,
//            Gender: response.Gender,
//            EmployeeAddress: response.EmployeeAddress,
//            RefZipcodeId: response.RefZipcodeId,
//            Kelurahan: response.Kelurahan,
//            EmployeeStatus: response.EmployeeStatus,
//            ContractStatus: response.ContractStatus,
//            AssignedStatus: response.AssignedStatus,
//            OfficeName: response.OfficeName
//          });


//          if (response.ListEmployeeFamily?.length) {
//            response.ListEmployeeFamily.forEach(family => {
//              this.SetFormArray(family);
//            });
//          }

//        })
//    }
//  }

//  AddEditEmployee() {
//    let reqObj = new ReqAddEditEmployeeObj();

//    reqObj.EmployeeId = this.EmployeeId;
//    reqObj.EmployeeName = this.FormEmployee.controls.EmployeeName.value;
//    reqObj.IsMarried = this.FormEmployee.controls.IsMarried.value;
//    reqObj.JoinDt = this.FormEmployee.controls.JoinDt.value;
//    reqObj.EmployeePhoneNumber = this.FormEmployee.controls.EmployeePhoneNumber.value;
//    reqObj.Kelurahan = this.FormEmployee.controls.Kelurahan.value;
//    reqObj.Kecamatan = this.FormEmployee.controls.Kecamatan.value;
//    reqObj.Kota = this.FormEmployee.controls.Kota.value;
//    reqObj.KtpNo = this.FormEmployee.controls.KtpNo.value;
//    reqObj.Gender = this.FormEmployee.controls.Gender.value;
//    reqObj.EmployeeAddress = this.FormEmployee.controls.EmployeeAddress.value;
//    reqObj.RefZipcodeId = this.FormEmployee.controls.RefZipcodeId.value;
//    reqObj.ContractStatus = this.FormEmployee.controls.ContractStatus.value;


//    reqObj.ListEmployeeFamily = new ReqListEmployeeFamilyObj();
//    reqObj.ListEmployeeFamily.ListEmployeeFamily = [];


//    this.GetFormFamilyList.controls.forEach(x => {
//      let family = new ReqEmployeeFamilyObj();
//      family.EmployeeFamilyId = x.value.EmployeeFamilyId;
//      family.FamilyName = x.value.FamilyName;
//      family.RefFamilyRelationId = x.value.RefFamilyRelationId;
//      family.FamilyAdress = x.value.FamilyAdress;
//      family.FamilyPhoneNumber = x.value.FamilyPhoneNumber;

//      reqObj.ListEmployeeFamily.ListEmployeeFamily.push(family);
//    });

//    this.http.post(URLConstant.AddEditEmployee, reqObj, AdInsConstant.SpinnerOptions).subscribe(
//      (response: any) => {
//        this.toastr.successMessage(response.Message);
//        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
//      })
//  }

//  BackToPaging() {
//    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING])
//  }

//  GetLookupZipcodeValue(ev) {
//    this.FormEmployee.patchValue({
//      RefZipcodeId: ev.RefZipcodeId,
//      Kecamatan: ev.Kecamatan,
//      Kelurahan: ev.Kelurahan,
//      Kota: ev.Kota
//    })
//  }

//  get GetFormFamilyList(): FormArray {
//    return this.FormEmployee.get('FamilyList') as FormArray;
//  }

//  SetFormArray(family?: any) {
//    const familyForm = this.fb.group({
//      EmployeeFamilyId: [family?.EmployeeFamilyId || ''],
//      FamilyName: [family?.FamilyName || '', Validators.required],
//      RefFamilyRelationId: [family?.RefFamilyRelationId || '', Validators.required],
//      FamilyAdress: [family?.FamilyAdress || '', Validators.required],
//      FamilyPhoneNumber: [family?.FamilyPhoneNumber || '', Validators.required]
//    });

//    this.GetFormFamilyList.push(familyForm);
//  }

//  DeleteFormArray(index: number) {
//    this.GetFormFamilyList.removeAt(index);
//  }
//}


import { Component, OnInit } from '@angular/core';
import { InputLookupObj } from '../../../shared/model/input-lookup-obj.model';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { AdInsConstant } from '../../../shared/AdInstConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { HttpClient } from '@angular/common/http';
import { ReqAddEditEmployeeObj } from '../../../shared/model/employee/ReqAddEditEmployeeObj.model';
import { NGXToastrService } from '../../../shared/services/toastr.service';
import { ReqEmployeeFamilyObj } from '../../../shared/model/employee/ReqEmployeeFamilyObj.model';
import { ReqListEmployeeFamilyObj } from '../../../shared/model/employee/ReqListEmployeeFamilyObj.model';

@Component({
  selector: 'app-employee-add',
  templateUrl: './employee-add.component.html',
  styleUrls: ['./employee-add.component.css']
})
export class EmployeeAddComponent implements OnInit {

  EmployeeId: number = 0;
  lookupInput: InputLookupObj = new InputLookupObj();

  FormEmployee = this.fb.group({
    EmployeeCode: [''],
    EmployeeName: ['', Validators.required],
    IsMarried: [false],
    JoinDt: ['', Validators.required],
    EmployeePhoneNumber: ['', Validators.required],
    Kecamatan: [''],
    Kota: [''],
    KtpNo: ['', Validators.required],
    Gender: ['', Validators.required],
    EmployeeAddress: ['', Validators.required],
    RefZipcodeId: ['', Validators.required],
    Kelurahan: [''],
    EmployeeStatus: [''],
    ContractStatus: ['', Validators.required],
    AssignedStatus: [''],
    OfficeName: ['-'],

    FamilyList: this.fb.array([])
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService
  ) {
    //this.route.queryParams.subscribe(params => {
    //  if (params["EmployeeId"] != null) {
    //    this.EmployeeId = params["EmployeeId"];
    //  }
    //});

    this.route.queryParams.subscribe(params => {
      if (params["EmployeeId"] != null) {
        this.EmployeeId = Number(params["EmployeeId"]); // ✅ ADD THIS
      }
    });
  }

  ngOnInit(): void {

    this.lookupInput.urlJson = "./assets/lookup/Zipcode/lookupZipcode.json";
    this.lookupInput.genericJson = "./assets/lookup/Zipcode/lookupZipcode.json";
    this.lookupInput.pagingJson = "./assets/lookup/Zipcode/lookupZipcode.json";

    if (this.EmployeeId > 0) {
      this.http.post(URLConstant.GetEmployeeByEmployeeId, { Id: this.EmployeeId })
        .subscribe((response: any) => {

          // PATCH EMPLOYEE
          this.FormEmployee.patchValue({
            EmployeeCode: response.EmployeeCode,
            EmployeeName: response.EmployeeName,
            IsMarried: response.IsMarried,
            JoinDt: response.JoinDt,
            EmployeePhoneNumber: response.EmployeePhoneNumber,
            Kecamatan: response.Kecamatan,
            Kota: response.Kota,
            KtpNo: response.KtpNo,
            Gender: response.Gender,
            EmployeeAddress: response.EmployeeAddress,
            RefZipcodeId: response.RefZipcodeId,
            Kelurahan: response.Kelurahan,
            EmployeeStatus: response.EmployeeStatus,
            ContractStatus: response.ContractStatus,
            AssignedStatus: response.AssignedStatus,
            OfficeName: response.OfficeName
          });

          // ✅ LOAD FAMILY (EDIT MODE)
          if (response.ListEmployeeFamily?.length) {
            response.ListEmployeeFamily.forEach(family => {
              this.SetFormArray(family);
            });
          }

        });
    }
  }

  // =========================
  // SUBMIT
  // =========================
  AddEditEmployee() {

    let reqObj = new ReqAddEditEmployeeObj();

    reqObj.EmployeeId = this.EmployeeId;
    reqObj.EmployeeName = this.FormEmployee.controls.EmployeeName.value;
    reqObj.IsMarried = this.FormEmployee.controls.IsMarried.value;
    reqObj.JoinDt = this.FormEmployee.controls.JoinDt.value;
    reqObj.EmployeePhoneNumber = this.FormEmployee.controls.EmployeePhoneNumber.value;
    reqObj.Kelurahan = this.FormEmployee.controls.Kelurahan.value;
    reqObj.Kecamatan = this.FormEmployee.controls.Kecamatan.value;
    reqObj.Kota = this.FormEmployee.controls.Kota.value;
    reqObj.KtpNo = this.FormEmployee.controls.KtpNo.value;
    reqObj.Gender = this.FormEmployee.controls.Gender.value;
    reqObj.EmployeeAddress = this.FormEmployee.controls.EmployeeAddress.value;
    reqObj.RefZipcodeId = this.FormEmployee.controls.RefZipcodeId.value;
    reqObj.ContractStatus = this.FormEmployee.controls.ContractStatus.value;

    // ✅ FIX NULL ERROR
    reqObj.ListEmployeeFamily = new ReqListEmployeeFamilyObj();
    reqObj.ListEmployeeFamily.ListEmployeeFamily = [];

    // ✅ LOOP FAMILY
    this.GetFormFamilyList.controls.forEach(x => {
      let family = new ReqEmployeeFamilyObj();

      family.EmployeeFamilyId = x.value.EmployeeFamilyId;
      family.FamilyName = x.value.FamilyName;
      family.RefFamilyRelationId = x.value.RefFamilyRelationId;
      family.FamilyAddress = x.value.FamilyAddress; // ✅ FIXED NAME
      family.FamilyPhoneNumber = x.value.FamilyPhoneNumber;

      reqObj.ListEmployeeFamily.ListEmployeeFamily.push(family);
    });

    this.http.post(URLConstant.AddEditEmployee, reqObj, AdInsConstant.SpinnerOptions)
      .subscribe((response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
      });
  }

  // =========================
  // NAVIGATION
  // =========================
  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
  }

  // =========================
  // LOOKUP
  // =========================
  GetLookupZipcodeValue(ev) {
    this.FormEmployee.patchValue({
      RefZipcodeId: ev.RefZipcodeId,
      Kecamatan: ev.Kecamatan,
      Kelurahan: ev.Kelurahan,
      Kota: ev.Kota
    });
  }

  // =========================
  // FORM ARRAY
  // =========================
  get GetFormFamilyList(): FormArray {
    return this.FormEmployee.get('FamilyList') as FormArray;
  }

  SetFormArray(family?: any) {
    const familyForm = this.fb.group({
      EmployeeFamilyId: [family?.EmployeeFamilyId || ''],
      FamilyName: [family?.FamilyName || '', Validators.required],
      RefFamilyRelationId: [family?.RefFamilyRelationId || '', Validators.required],
      FamilyAddress: [family?.FamilyAddress || '', Validators.required], // ✅ FIXED
      FamilyPhoneNumber: [family?.FamilyPhoneNumber || '', Validators.required]
    });

    this.GetFormFamilyList.push(familyForm);
  }

  DeleteFormArray(index: number) {
    this.GetFormFamilyList.removeAt(index);
  }

}
