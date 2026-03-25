import { formatDate } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { AdInsConstant } from '../../../shared/AdInstConstant';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { ReqAddEditEmployee } from '../../../shared/model/employee/req-add-edit-employee-obj.model';
import { ReqEmployeeFamily } from '../../../shared/model/employee/req-employee-family.model';
import { InputLookupObj } from '../../../shared/model/input-lookup-obj.model';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { NGXToastrService } from '../../../shared/services/toastr.service';



@Component({
  selector: 'app-employee-uc-add-edit',
  templateUrl: './employee-uc-add-edit.component.html',
  styleUrls: ['./employee-uc-add-edit.component.css']
})
export class EmployeeUcAddEditComponent implements OnInit {

  EmployeeId: number = 0;
  ListFamilyType: any[] = [];
  lookupInput: InputLookupObj = new InputLookupObj();

  FormEmployee = this.fb.group({
    EmployeeName: ['', Validators.required],
    IsMarried: ['', Validators.required],
    JoinDt: ['', Validators.required],
    EmployeePhoneNumber: ['', Validators.required],
    KtpNo: ['', Validators.required],
    Gender: ['', Validators.required],
    EmployeeAddress: ['', Validators.required],
    ContractStatus: ['', Validators.required],
    RefZipcodeId: ['', Validators.required],
    ListEmployeeFamily: this.fb.array([]),

    Zipcode: [{ value: '', disabled: true }],
    Kelurahan: [{ value: '', disabled: true }],
    Kecamatan: [{ value: '', disabled: true }],
    Kota: [{ value: '', disabled: true }],
    EmployeeCode: [{ value: '', disabled: true }],
    AssignedStatus: [{ value: '', disabled: true }],
    EmployeeStatus: [{ value: '', disabled: true }],
    OfficeName: [{ value: '', disabled: true }],
  })

  constructor(private router: Router, private fb: FormBuilder, private route: ActivatedRoute, private toastr: NGXToastrService, private http: HttpClient) {
    this.route.queryParams.subscribe(params => {
      if (params["EmployeeId"] != null) {
        this.EmployeeId = params["EmployeeId"]
      }
    })
  }

  ngOnInit(): void {
    this.http.post(URLConstant.GetListKeyValueRefFamilyRelationKeyValue, {}).subscribe(
      (response: any) => {
        this.ListFamilyType = response.ReturnObject
      }
    );

    this.lookupInput.urlJson = './assets/lookup/lookupZipcodeExam.json';
    this.lookupInput.genericJson = './assets/lookup/lookupZipcodeExam.json';
    this.lookupInput.pagingJson = './assets/lookup/lookupZipcodeExam.json';

    if (this.EmployeeId > 0) {
      this.http.post(URLConstant.GetEmployeeDetailsByEmployeeId, { Id: this.EmployeeId }).subscribe(
        (response: any) => {
          this.FormEmployee.patchValue({
            EmployeeCode: response.EmployeeCode,
            EmployeeName: response.EmployeeName,
            IsMarried: response.IsMarried,
            JoinDt: formatDate(response.JoinDt, 'yyyy-MM-dd', 'en-US'),
            EmployeePhoneNumber: response.EmployeePhoneNumber,
            KtpNo: response.KtpNo,
            Gender: response.Gender,
            EmployeeAddress: response.EmployeeAddress,
            ContractStatus: response.ContractStatus,
            AssignedStatus: response.AssignedStatus,
            EmployeeStatus: response.EmployeeStatus,
            RefZipcodeId: response.RefZipcodeId,
            OfficeName: response.OfficeName ?? "-",
            Zipcode: response.Zipcode,
            Kecamatan: response.Kecamatan,
            Kelurahan: response.Kelurahan,
            Kota:response.Kota
          })

          this.lookupInput.nameSelect = response.Zipcode

          const employeeFamilyFormArray = this.FormEmployee.get('ListEmployeeFamily') as FormArray;
          employeeFamilyFormArray.clear();

          if (response.ListEmployeeFamily && response.ListEmployeeFamily.length > 0) {
            response.ListEmployeeFamily.forEach((family: any) => {
              const empFam = this.fb.group({
                RefFamilyRelationId: [family.RefFamilyRelationId],
                FamilyAddress: [family.FamilyAddress],
                FamilyName: [family.FamilyName],
                FamilyPhoneNumber: [family.FamilyPhoneNumber]
              });
              employeeFamilyFormArray.push(empFam);
            });
          }
        }
      )
    }
  }

  AddEditEmployee() {
    let reqObj = new ReqAddEditEmployee();
    reqObj.EmployeeId = this.EmployeeId;
    reqObj.EmployeeName = this.FormEmployee.controls.EmployeeName.value;
    reqObj.IsMarried = this.FormEmployee.controls.IsMarried.value;
    reqObj.JoinDt = this.FormEmployee.controls.JoinDt.value;
    reqObj.EmployeePhoneNumber = this.FormEmployee.controls.EmployeePhoneNumber.value;
    reqObj.KtpNo = this.FormEmployee.controls.KtpNo.value;
    reqObj.Gender = this.FormEmployee.controls.Gender.value;
    reqObj.EmployeeAddress = this.FormEmployee.controls.EmployeeAddress.value;
    reqObj.RefZipcodeId = this.FormEmployee.controls.RefZipcodeId.value;
    reqObj.ContractStatus = this.FormEmployee.controls.ContractStatus.value;
    this.FormEmployee.controls.ListEmployeeFamily.value.forEach(ef => {
      var empFam = new ReqEmployeeFamily();
      empFam.EmployeeId = this.EmployeeId;
      empFam.FamilyName = ef.FamilyName;
      empFam.FamilyAddress = ef.FamilyAddress;
      empFam.FamilyPhoneNumber = ef.FamilyPhoneNumber;
      empFam.RefFamilyRelationId = ef.RefFamilyRelationId
      reqObj.ListEmployeeFamily.push(empFam);
    })

    this.http.post(URLConstant.AddEditEmployee, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_UC_MANAGEMENT]);
      }
    )
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_UC_MANAGEMENT])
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
  }

  get GetFormEmployeeFamilyList(): FormArray {
    return this.FormEmployee.get('ListEmployeeFamily') as FormArray;
  }

  SetFormArray() {
    const employeeFamilyList = this.fb.group({
      FamilyName: ['', Validators.required],
      FamilyAddress: ['', Validators.required],
      FamilyPhoneNumber: ['', Validators.required],
      RefFamilyRelationId: ['', Validators.required]
    })
    this.GetFormEmployeeFamilyList.push(employeeFamilyList);

    console.log(this.FormEmployee)
  }

  DeleteFormArray(index) {
    this.GetFormEmployeeFamilyList.removeAt(index);
  }

  ResignEmployee() {
    if (confirm("Are you sure this employee is resigning?")) {
      const resObj = { employeeId: this.EmployeeId };

      this.http.post(URLConstant.ResignEmployee, resObj, AdInsConstant.SpinnerOptions).subscribe(
        (response: any) => {
          this.toastr.successMessage("Employee has resigned.");
          this.BackToPaging();
        }
      );
    }
  }
}
