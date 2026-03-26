import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { AdInsConstant } from 'app/shared/AdInstConstant';
import { CommonConstant } from 'app/shared/constant/CommonConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { ReqAddEditEmployeeObj } from 'app/shared/model/employee/req-add-edit-employee-obj.model';
import { InputLookupObj } from 'app/shared/model/input-lookup-obj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { NGXToastrService } from 'app/shared/services/toastr.service';
import { response } from 'express';

@Component({
  selector: 'app-employee-details',
  templateUrl: './employee-details.component.html',
  styleUrls: ['./employee-details.component.css']
})
export class EmployeeDetailsComponent implements OnInit {
  mode: string = "";
  EmployeeCode: string = "";
  lookupInput: InputLookupObj = new InputLookupObj();
  ListContractStatus: any[];
  ListFamilyRelations: any[];

  FormEmployee = this.fb.group({
    EmployeeCode: [''],
    EmployeeStatus: [''],
    AssignedStatus: [''],
    OfficePlacement: [''],
    EmployeeName: ['', Validators.required],
    IsMarried: [false, Validators.required],
    JoinDt: ['', Validators.required],
    EmployeePhoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]*$')]],
    KtpNo: ['', [Validators.required, Validators.pattern('^[0-9]*$')]],
    Gender: ['', Validators.required],
    EmployeeAddress: ['', Validators.required],
    ContractStatus: ['', Validators.required],
    RefZipcodeId: [0, Validators.required],
    Zipcode: ['', Validators.required],
    Kecamatan: [''],
    Kelurahan: [''],
    Kota: [''],
    FamilyList: this.fb.array([])
  })

  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private http: HttpClient, private toastr: NGXToastrService) {
    this.route.queryParams.subscribe(params => {
      if (params["EmployeeCode"] != null) {
        this.EmployeeCode = params["EmployeeCode"]
      }
      if (params["mode"] != null) {
        this.mode = params["mode"]
      }
    })
  }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllContractStatus, {}).subscribe(
      (response: any) => {
        this.ListContractStatus = response.ListContractStatus;
      })

    this.http.post(URLConstant.GetAllRefFamilyRelations, {}).subscribe(
      (response: any) => {
        this.ListFamilyRelations = response.ListFamilyRelations;
      })

    this.lookupInput.urlJson = "./assets/uclookup/RefZipcode/LookupRefZipcode.json";
    this.lookupInput.genericJson = "./assets/uclookup/RefZipcode/LookupRefZipcode.json";
    this.lookupInput.pagingJson = "./assets/uclookup/RefZipcode/LookupRefZipcode.json";

    if (this.EmployeeCode != null && this.mode == "edit") {
      this.http.post(URLConstant.GetEmployeeAndEmployeFamilyByCode, { Code: this.EmployeeCode }).subscribe(
        (response: any) => {
          this.FormEmployee.patchValue({
            EmployeeCode: response.EmployeeCode,
            EmployeeStatus: response.EmployeeStatus,
            AssignedStatus: response.AssignedStatus,
            OfficePlacement: response.OfficePlacement,
            EmployeeName: response.EmployeeName,
            IsMarried: response.IsMarried,
            JoinDt: response.JoinDt,
            EmployeePhoneNumber: response.EmployeePhoneNumber,
            KtpNo: response.KtpNo,
            Gender: response.Gender,
            Zipcode: response.Zipcode,
            Kecamatan: response.Kecamatan,
            Kelurahan: response.Kelurahan,
            Kota: response.Kota,
            EmployeeAddress: response.EmployeeAddress,
            ContractStatus: response.ContractStatus,
            RefZipcodeId: response.RefZipcodeId
          });

          this.lookupInput.idSelect = response.RefZipcodeId;
          this.lookupInput.nameSelect = response.Zipcode;

          const familyArray = this.FormEmployee.get('FamilyList') as FormArray;

          response.ListEmployeeFamilies.ListEmployeeFamily.forEach((family: any) => {
            familyArray.push(
              this.fb.group({
                FamilyName: [family.FamilyName],
                RefFamilyRelationId: [family.RefFamilyRelationId],
                FamilyAddress: [family.FamilyAddress],
                FamilyPhoneNumber: [family.FamilyPhoneNumber]
              })
            )
          })
        }
      )
    }
  }

  AddEditEmployee() {
    let reqObj = new ReqAddEditEmployeeObj();
    reqObj.EmployeeCode = this.EmployeeCode;
    reqObj.EmployeeName = this.FormEmployee.controls.EmployeeName.value;
    reqObj.IsMarried = this.FormEmployee.controls.IsMarried.value;
    reqObj.EmployeePhoneNumber = this.FormEmployee.controls.EmployeePhoneNumber.value;
    reqObj.JoinDt = this.FormEmployee.controls.JoinDt.value;
    reqObj.KtpNo = this.FormEmployee.controls.KtpNo.value;
    reqObj.Gender = this.FormEmployee.controls.Gender.value;
    reqObj.EmployeeAddress = this.FormEmployee.controls.EmployeeAddress.value;
    reqObj.ContractStatus = this.FormEmployee.controls.ContractStatus.value;
    reqObj.RefZipcodeId = this.FormEmployee.controls.RefZipcodeId.value;
    reqObj.EmployeeFamilies = this.FormEmployee.get('FamilyList')?.value;

    if (this.EmployeeCode == "" && this.mode != 'edit') {
      this.http.post(URLConstant.AddEmployee, reqObj, AdInsConstant.SpinnerOptions).subscribe(
        (response: any) => {
          this.toastr.successMessage(response.Message);
          AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
        })
    } else {
      this.http.post(URLConstant.UpdEmployee, reqObj, AdInsConstant.SpinnerOptions).subscribe(
        (response: any) => {
          this.toastr.successMessage(response.Message);
          AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
        })
    }
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING])
  }

  ResignEmployee() {
    this.http.post(URLConstant.ResignEmployee, { Code: this.EmployeeCode })
      .subscribe((response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
      });
  }

  ConfirmResign() {
    if (confirm('Are you sure you want to resign this employee?')) {
      this.ResignEmployee();
    }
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

  GetLookupRefZipcodeValue(ev) {
    console.log(ev)
    this.FormEmployee.patchValue({
      RefZipcodeId: ev.RefZipcodeId,
      Zipcode: ev.Zipcode,
      Kecamatan: ev.Kecamatan,
      Kelurahan: ev.Kelurahan,
      Kota: ev.Kota
    })
  }

  get GetFormFamilyList(): FormArray {
    return this.FormEmployee.get('FamilyList') as FormArray;
  }

  SetFormArray() {
    const familyForm = this.fb.group({
      FamilyName: ['', Validators.required],
      RefFamilyRelationId: [0, Validators.required],
      FamilyAddress: ['', Validators.required],
      FamilyPhoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]*$')]]
    })
    this.GetFormFamilyList.push(familyForm);

    console.log(this.FormEmployee)
  }

  DeleteFormArray(index) {
    this.GetFormFamilyList.removeAt(index);
  }

  onlyNumber(event: KeyboardEvent) {
    const charCode = event.which ? event.which : event.keyCode;

    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  }
  
}

