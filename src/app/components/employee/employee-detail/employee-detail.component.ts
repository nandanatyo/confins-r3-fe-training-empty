import { Component, OnInit } from '@angular/core';
import { CommonConstant } from 'app/shared/constant/CommonConstant';
import { NGXToastrService } from 'app/shared/services/toastr.service';
import { formatDate } from '@angular/common';
import { FormArray, Validators, FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { AdInsConstant } from 'app/shared/AdInstConstant';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { ReqAddEditEmployeeObj } from 'app/shared/model/employee/req-add-edit-employee-obj.model';
import { InputLookupObj } from 'app/shared/model/input-lookup-obj.model';
import { ReqEmployeeFamilyObj } from 'app/shared/model/employee/req-employee-family-obj.model';
 
@Component({
  selector: 'app-employee-detail',
  templateUrl: './employee-detail.component.html',
  styleUrls: ['./employee-detail.component.css']
})
export class EmployeeDetailComponent implements OnInit {
  EmployeeCode: string = '';
  ListRefTaxSchemes: any[];
  lookupInput: InputLookupObj = new InputLookupObj();
  ListEmployeeFamily: any[] = [];

 
  FormEmployee = this.fb.group({
    EmployeeName: ['', Validators.required],
    EmployeeCode: [''],
    OfficeId: [null],
    OfficeName: ['-'],
    KtpNo: ['', Validators.required],
    Gender: ['', Validators.required],
    IsMarried: [false],
    JoinDt: ['', Validators.required],
    EmployeeAddress: ['', Validators.required],
    EmployeePhoneNumber: ['', Validators.required],
    EmployeeStatus: [''],
    ContractStatus: ['', Validators.required],
    AssignedStatus: [''],
    RefZipcodeId: [0, Validators.required],
    Zipcode: ['', Validators.required],
    Kecamatan: ['', Validators.required],
    Kelurahan: ['', Validators.required],
    Kota: ['', Validators.required],
    EmployeeFamily: this.fb.array([])
  })
 
 
  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private http: HttpClient, private toastr: NGXToastrService) {
    this.route.queryParams.subscribe(params => {
      if (params["EmployeeCode"] != null) {
        this.EmployeeCode = params["EmployeeCode"]
      }
    })
 
  }
 
 
  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRefTaxScheme, {}).subscribe(
      (response: any) => {
        this.ListRefTaxSchemes = response.RefTaxSchemeObjList;
      })
 
    this.http.post(URLConstant.GetAllRefFamilyRelation, {}).subscribe(
      (response: any) => {
        this.ListEmployeeFamily = response.RefFamilyRelationObjList;
      })
 
 
    this.lookupInput.urlJson = "./assets/lookup/zipcode/lookupZipcode.json";
    this.lookupInput.genericJson = "./assets/lookup/zipcode/lookupZipcode.json";
    this.lookupInput.pagingJson = "./assets/lookup/zipcode/lookupZipcode.json";
     
    if (this.EmployeeCode != '') {
      this.http.post(URLConstant.GetEmployeeByEmployeeCode, { code: this.EmployeeCode }).subscribe(
        (response: any) => {
          this.FormEmployee.patchValue({
            EmployeeName: response.EmployeeName,
            EmployeeCode: response.EmployeeCode,
            OfficeId: response.OfficeId,
            OfficeName: response.OfficeName,
            KtpNo: response.KtpNo,
            Gender: response.Gender,
            IsMarried: response.IsMarried,
            JoinDt: formatDate(response.JoinDt, 'yyyy-MM-dd', 'en-US'),
            EmployeeAddress: response.EmployeeAddress,
            EmployeePhoneNumber: response.EmployeePhoneNumber,
            EmployeeStatus: response.EmployeeStatus,
            ContractStatus: response.ContractStatus,
            AssignedStatus: response.AssignedStatus,
            RefZipcodeId: response.RefZipcodeId,
            Zipcode: response.Zipcode,
            Kecamatan: response.Kecamatan,
            Kelurahan: response.Kelurahan,
            Kota: response.Kota,

          })
          this.lookupInput.nameSelect = response.Zipcode;
          
          let familyArray = this.GetFormFamilyList;
          familyArray.clear(); // Hapus baris kosong bawaan
          if (response.ListEmployeeFamilyObj && response.ListEmployeeFamilyObj.length > 0) {
            response.ListEmployeeFamilyObj.forEach(fam => {
              const familyForm = this.fb.group({
              FamilyName: [fam.FamilyName, Validators.required],
              RefFamilyRelationId: [fam.RefFamilyRelationId, Validators.required],
              FamilyAddress: [fam.FamilyAddress, Validators.required],
              FamilyPhoneNumber: [fam.FamilyPhoneNumber, Validators.required]
            });
          familyArray.push(familyForm);
        });
      }
        })
        
    }

  }
 
  AddEditEmployee() {
    let reqObj = new ReqAddEditEmployeeObj();
    reqObj.EmployeeName = this.FormEmployee.controls.EmployeeName.value;
    reqObj.EmployeeCode= this.FormEmployee.controls.EmployeeCode.value;
    reqObj.OfficeId= this.FormEmployee.controls.OfficeId.value;
    reqObj.KtpNo = this.FormEmployee.controls.KtpNo.value;
    reqObj.Gender = this.FormEmployee.controls.Gender.value;
    reqObj.IsMarried= this.FormEmployee.controls.IsMarried.value;
    reqObj.JoinDt = this.FormEmployee.controls.JoinDt.value;
    reqObj.EmployeeAddress = this.FormEmployee.controls.EmployeeAddress.value;
    reqObj.EmployeePhoneNumber = this.FormEmployee.controls.EmployeePhoneNumber.value;
    reqObj.EmployeeStatus = this.FormEmployee.controls.EmployeeStatus.value;
    reqObj.ContractStatus = this.FormEmployee.controls.ContractStatus.value;
    reqObj.AssignedStatus = this.FormEmployee.controls.AssignedStatus.value;
    reqObj.RefZipcodeId = this.FormEmployee.controls.RefZipcodeId.value;
    this.FormEmployee.controls.EmployeeFamily.value.forEach(e => {
      var fam = new ReqEmployeeFamilyObj();
      fam.FamilyName= e.FamilyName;
      fam.RefFamilyRelationId = e.RefFamilyRelationId;
      fam.FamilyAddress = e.FamilyAddress;
      fam.FamilyPhoneNumber = e.FamilyPhoneNumber;
      reqObj.ListEmployeeFamilyObj.push(fam);
      
    });


    this.http.post(URLConstant.AddEmployeeAndEmployeeFamily, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
      })
  }
 
  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING])
  }
 
  Check() {
    const invalid = [];
    const controls = this.FormEmployee.controls;
    for (const name in controls) {
      if (controls[name].invalid) {
        invalid.push(name);
      }
    }
 
    console.log(invalid)
    console.log(this.FormEmployee)
 
  }
 
  GetLookupZipcodeValue(ev) {
    console.log(ev)
    this.FormEmployee.patchValue({
      RefZipcodeId: ev.RefZipcodeId,
      Zipcode: ev.Zipcode,
      Kecamatan: ev.Kecamatan,
      Kelurahan: ev.Kelurahan,
      Kota: ev.Kota
    })

    console.log("Data sudah berhasil masuk!")
  }
 
  get GetFormFamilyList(): FormArray {
    return this.FormEmployee.get('EmployeeFamily') as FormArray;
  }
 
 
  SetFormArray() {
    const familyForm = this.fb.group({
      FamilyName: ['', Validators.required],
      RefFamilyRelationId: [0, Validators.required],
      FamilyAddress: ['', Validators.required],
      FamilyPhoneNumber: ['', Validators.required]
    })
    this.GetFormFamilyList.push(familyForm);
 
    console.log(this.FormEmployee)
  }
 
  DeleteFormArray(index) {
    this.GetFormFamilyList.removeAt(index);
  }
  

  Resign() {
    if (confirm("Resign this Employee?")) {
    this.http.post(URLConstant.DeleteAttendanceAndResign, { EmployeeCode: this.EmployeeCode }).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        this.BackToPaging();
      },
      (error) => {
        this.toastr.errorMessage("An error has occurred");
      }
    );
  }
  }
}