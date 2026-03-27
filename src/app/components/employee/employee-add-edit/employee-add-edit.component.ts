import { Component, OnInit } from '@angular/core';
import { NGXToastrService } from 'app/shared/services/toastr.service';
import { formatDate } from '@angular/common';
import { FormArray, Validators, FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { InputLookupObj } from 'app/shared/model/input-lookup-obj.model';
import { ReqAddEditEmployeeObj, ReqEmployeeFamilyObj } from 'app/shared/model/employee/req-add-employee-obj.model';

@Component({
  selector: 'app-employee-add-edit',
  templateUrl: './employee-add-edit.component.html',
  styleUrls: ['./employee-add-edit.component.css']
})
export class EmployeeAddEditComponent implements OnInit {

  EmployeeId: number = 0;
  mode: string = 'add';

  ListContractStatus: any[];
  ListRefFamilyRelation: any[];

  lookupInput: InputLookupObj = new InputLookupObj();

  FormEmployee = this.fb.group({
    EmployeeId: [0],
    EmployeeCode: [{ value: '', disabled: true }],
    EmployeeName: ['', Validators.required],
    KtpNo: ['', [Validators.required, Validators.pattern("^[0-9]+$")]],
    Gender: ['', Validators.required],
    IsMarried: [false],
    JoinDate: ['', Validators.required],
    EmployeeAddress: ['', Validators.required],
    EmployeePhoneNumber: ['', [Validators.required, Validators.pattern("^[0-9]+$")]],
    RefZipcodeId: ['', Validators.required],
    Zipcode: [''],
    Kecamatan: [''],
    Kelurahan: [''],
    Kota: [''],

    ContractStatus: ['', Validators.required],
    AssignedStatus: [''],
    OfficePlacement: [''],

    Families: this.fb.array([])
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService
  ) {
    this.route.queryParams.subscribe(params => {
      if (params["EmployeeId"]) {
        this.EmployeeId = params["EmployeeId"];
      }
      if (params["mode"]) {
        this.mode = params["mode"];
      }
    });
  }

  ngOnInit(): void {

    // 🔹 dropdown
    this.http.post(URLConstant.GetAllRefFamilyRelation, {}).subscribe(
      (response: any) => {
        this.ListRefFamilyRelation = response.ListRefFamilyRelation;
      }
    );

    this.http.post(URLConstant.GetAllContractStatus, {}).subscribe(
      (response: any) => {
        this.ListContractStatus = response.ListContractStatus;
      }
    );

    // 🔹 lookup zipcode
    this.lookupInput.urlJson = "./assets/lookup/LookupZipcode/lookupZipcode.json";
    this.lookupInput.genericJson = "./assets/lookup/LookupZipcode/lookupZipcode.json";
    this.lookupInput.pagingJson = "./assets/lookup/LookupZipcode/lookupZipcode.json";

    // 🔹 EDIT MODE
    if (this.EmployeeId > 0 && this.mode === 'edit') {
      this.http.post(URLConstant.GetEmployeeDataById, { Id: this.EmployeeId })
        .subscribe((response: any) => {

          // Binding data ke Lookup UI Biar muncul namanya pas pertama buka
          this.lookupInput.nameSelect = response.Zipcode;
          this.lookupInput.jsonSelect = { Zipcode: response.Zipcode };

          this.FormEmployee.patchValue({
            EmployeeId: response.EmployeeId,
            EmployeeCode: response.EmployeeCode,

            EmployeeName: response.EmployeeName,
            KtpNo: response.KtpNo,
            Gender: response.Gender,
            IsMarried: response.IsMarried,
            JoinDate: formatDate(response.JoinDate, 'yyyy-MM-dd', 'en-US'),

            EmployeeAddress: response.EmployeeAddress,
            EmployeePhoneNumber: response.EmployeePhoneNumber,

            RefZipcodeId: response.RefZipcodeId,
            Zipcode: response.Zipcode,
            Kecamatan: response.Kecamatan,
            Kelurahan: response.Kelurahan,
            Kota: response.Kota,

            ContractStatus: response.ContractStatus,
            AssignedStatus: response.AssignedStatus,
            OfficePlacement: response.OfficePlacement
          });

          // 🔹 Families
          this.GetFormFamilies.clear();

          if (response.Families && response.Families.length > 0) {
            response.Families.forEach(f => {
              this.SetFormArray(f);
            });
          } else {
            this.SetFormArray();
          }
        });
    }
  }

  // =============================
  // FORM ARRAY
  // =============================
  get GetFormFamilies(): FormArray {
    return this.FormEmployee.get('Families') as FormArray;
  }

  SetFormArray(data: any = null) {
    const familyForm = this.fb.group({
      EmployeeFamilyId: [data?.EmployeeFamilyId || null],
      FamilyName: [data?.FamilyName || '', Validators.required],
      RefFamilyRelationId: [data?.RefFamilyRelationId || '', Validators.required],
      FamilyAddress: [data?.FamilyAddress || '', Validators.required],
      FamilyPhoneNumber: [data?.FamilyPhoneNumber || '']
    });

    this.GetFormFamilies.push(familyForm);
  }

  DeleteFormArray(index: number) {
    this.GetFormFamilies.removeAt(index);
  }

  // =============================
  // SUBMIT
  // =============================
  AddEditEmployee() {
    const formValue = this.FormEmployee.getRawValue();
    let reqObj = new ReqAddEditEmployeeObj();

    reqObj.employeeId = this.EmployeeId;
    reqObj.employeeName = formValue.EmployeeName;
    reqObj.ktpNo = formValue.KtpNo;
    reqObj.gender = formValue.Gender;
    reqObj.isMarried = formValue.IsMarried;
    reqObj.joinDate = formValue.JoinDate
    reqObj.employeeAddress = formValue.EmployeeAddress;
    reqObj.employeePhoneNumber = formValue.EmployeePhoneNumber;
    reqObj.refZipcodeId = formValue.RefZipcodeId;
    reqObj.contractStatus = formValue.ContractStatus;

    // 🔹 Families
    reqObj.families = [];

    formValue.Families.forEach(f => {
      let fam = new ReqEmployeeFamilyObj();

      fam.employeeFamilyId = f.EmployeeFamilyId;
      fam.familyName = f.FamilyName;
      fam.refFamilyRelationId = f.RefFamilyRelationId;
      fam.familyAddress = f.FamilyAddress;
      fam.familyPhoneNumber = f.FamilyPhoneNumber;

      reqObj.families.push(fam);
    });

    this.http.post(URLConstant.AddEditEmployee, reqObj).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
      }
    );
  }

  // =============================
  // LOOKUP ZIPCODE
  // =============================
  GetLookupZipcodeValue(ev) {
    this.FormEmployee.patchValue({
      RefZipcodeId: ev.RefZipcodeId,
      Zipcode: ev.Zipcode,
      Kecamatan: ev.Kecamatan,
      Kelurahan: ev.Kelurahan,
      Kota: ev.Kota
    });
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
  }

  ResignEmployee() {

  // optional: confirm dulu
  const confirmResign = confirm('Are you sure want to resign this employee?');

  if (!confirmResign) return;

  const req = {
    Id: this.EmployeeId
  };

  this.http.post(URLConstant.ResignEmployee, req).subscribe(
      (response: any) => {
        this.toastr.successMessage('Employee resigned successfully');

        // 👉 balik ke paging / reload
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
      },
      (error) => {
        this.toastr.errorMessage('Failed to resign employee');
      }
    );
  }

}