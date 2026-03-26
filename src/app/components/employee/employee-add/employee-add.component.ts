import { Component, OnInit } from '@angular/core';
import { formatDate } from '@angular/common';
import { FormArray, Validators, FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { AdInsConstant } from 'app/shared/AdInstConstant';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { NGXToastrService } from 'app/shared/services/toastr.service';
import { InputLookupObj } from 'app/shared/model/input-lookup-obj.model';
import { ReqAddEditEmployeeObj } from 'app/shared/model/employee/req-add-edit-employee-obj.model';
import { ReqEmployeeFamilyObj } from 'app/shared/model/employee/req-employee-family-obj.model';

@Component({
  selector: 'app-employee-add',
  templateUrl: './employee-add.component.html',
  styleUrls: ['./employee-add.component.css']
})
export class EmployeeAddComponent implements OnInit {

  EmployeeId: number = 0;
  ListFamilyRelation: any[] = [];
  lookupZipcodeInput: InputLookupObj = new InputLookupObj();

  FormEmployee = this.fb.group({
    EmployeeCode: [''],
    EmployeeStatus: [''],
    AssignedStatus: [''], 
    EmployeeName: ['', Validators.required],
    KtpNo: ['', [Validators.required, Validators.pattern('^[0-9]+$'), Validators.minLength(16), Validators.maxLength(16)]],
    IsMarried: [false, Validators.required],
    Gender: ['', Validators.required],
    JoinDt: ['', Validators.required],
    EmployeeAddress: ['', Validators.required],
    EmployeePhoneNumber: ['', Validators.required],
    RefZipcodeId: ['', Validators.required],
    Zipcode: [''],
    Kelurahan: [''],
    Kecamatan: [''],
    Kota: [''],
    ContractStatus: ['', Validators.required],
    FamilyList: this.fb.array([])
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService
  ) {
    this.route.queryParams.subscribe(params => {
      if (params['EmployeeId'] != null) {
        this.EmployeeId = params['EmployeeId'];
      }
    });
  }

  ngOnInit(): void {
    this.lookupZipcodeInput.urlJson = './assets/lookup/lookupZipcode.json';
    this.lookupZipcodeInput.genericJson = './assets/lookup/lookupZipcode.json';
    this.lookupZipcodeInput.pagingJson = './assets/lookup/lookupZipcode.json';

    this.http.post(URLConstant.GetListFamilyRelation, {}).subscribe(
      (response: any) => {
        // Sesuaikan dengan nama property response API Anda
        // Cek di Swagger: bisa ListRefFamilyRelation, ReturnObject, atau langsung array
        this.ListFamilyRelation = Array.isArray(response)
          ? response
          : (response.ListRefFamilyRelation ?? response.ReturnObject ?? []);

        console.log('ListFamilyRelation loaded:', this.ListFamilyRelation);

        if (this.EmployeeId > 0) {
          this.LoadEditData();
        }
      }
    );
  }

  LoadEditData() {
    this.http.post(URLConstant.GetEmployeeById, { Id: this.EmployeeId }).subscribe(
      (response: any) => {
        this.FormEmployee.patchValue({
          EmployeeCode: response.EmployeeCode, 
          EmployeeStatus: response.EmployeeStatus,
          AssignedStatus: response.AssignedStatus, 
          EmployeeName: response.EmployeeName,
          KtpNo: response.KtpNo,
          IsMarried: response.IsMarried,
          Gender: response.Gender,
          JoinDt: formatDate(response.JoinDt, 'yyyy-MM-dd', 'en-US'),
          EmployeeAddress: response.EmployeeAddress,
          EmployeePhoneNumber: response.EmployeePhoneNumber,
          RefZipcodeId: response.RefZipcodeId,
          Kelurahan: response.Kelurahan,
          Kecamatan: response.Kecamatan,
          Kota: response.Kota,
          ContractStatus: response.ContractStatus
        });

        this.lookupZipcodeInput.nameSelect = response.Zipcode;

        const familyFormArray = this.FormEmployee.get('FamilyList') as FormArray;
        familyFormArray.clear();

        if (response.ListEmployeeFamily && response.ListEmployeeFamily.length > 0) {
          response.ListEmployeeFamily.forEach((family: any) => {
            familyFormArray.push(this.fb.group({
              EmployeeFamilyId: [family.EmployeeFamilyId],
              FamilyName: [family.FamilyName, Validators.required],
              RefFamilyRelationId: [Number(family.RefFamilyRelationId), Validators.required],
              FamilyAddress: [family.FamilyAddress, Validators.required],
              FamilyPhoneNumber: [family.FamilyPhoneNumber, Validators.required]
            }));
          });
        }
      }
    );
  }

  GetLookupZipcodeValue(ev: any) {
    this.FormEmployee.patchValue({
      RefZipcodeId: ev.RefZipcodeId,
      Zipcode: ev.Zipcode,
      Kelurahan: ev.Kelurahan,
      Kecamatan: ev.Kecamatan,
      Kota: ev.Kota
    });
  }

  AddEditEmployee() {
    console.log('Form Value:', this.FormEmployee.value);
    console.log('FamilyList:', this.FormEmployee.controls.FamilyList.value);

    if (this.FormEmployee.invalid) {
      this.toastr.warningMessage('Please check your input.');
      return;
    }

    let reqObj = new ReqAddEditEmployeeObj();
    reqObj.EmployeeId = this.EmployeeId;
    reqObj.EmployeeName = this.FormEmployee.controls.EmployeeName.value;
    reqObj.KtpNo = this.FormEmployee.controls.KtpNo.value;
    reqObj.IsMarried = this.FormEmployee.controls.IsMarried.value;
    reqObj.Gender = this.FormEmployee.controls.Gender.value;
    reqObj.JoinDt = this.FormEmployee.controls.JoinDt.value;
    reqObj.EmployeeAddress = this.FormEmployee.controls.EmployeeAddress.value;
    reqObj.EmployeePhoneNumber = this.FormEmployee.controls.EmployeePhoneNumber.value;
    reqObj.RefZipcodeId = this.FormEmployee.controls.RefZipcodeId.value;
    reqObj.ContractStatus = this.FormEmployee.controls.ContractStatus.value;

    // FamilyList langsung sebagai array — TIDAK pakai ListEmployeeFamily wrapper
    reqObj.FamilyList = this.FormEmployee.controls.FamilyList.value.map((control: any) => {
      let familyObj = new ReqEmployeeFamilyObj();
      familyObj.EmployeeId = this.EmployeeId;
      familyObj.FamilyName = control.FamilyName;
      familyObj.RefFamilyRelationId = Number(control.RefFamilyRelationId); // pastikan number
      familyObj.FamilyAddress = control.FamilyAddress;
      familyObj.FamilyPhoneNumber = control.FamilyPhoneNumber;
      return familyObj;
    });

    console.log('reqObj sent:', JSON.stringify(reqObj)); // cek payload final

    this.http.post(URLConstant.AddEditEmployee, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
      }
    );
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
  }

  get GetFormFamilyList(): FormArray {
    return this.FormEmployee.get('FamilyList') as FormArray;
  }

  SetFamilyFormArray() {
    this.GetFormFamilyList.push(this.fb.group({
      EmployeeFamilyId: [0],
      FamilyName: ['', Validators.required],
      RefFamilyRelationId: ['', Validators.required],
      FamilyAddress: ['', Validators.required],
      FamilyPhoneNumber: ['', Validators.required]
    }));
  }

  DeleteFamilyFormArray(index: number) {
    this.GetFormFamilyList.removeAt(index);
  }

  ResignEmployee() {
    if (!confirm("Are you sure want to resign this employee?")) return;

    // Sesuaikan mapping object dengan kebutuhan API Backend
    let reqObj = {
      requestDateTime: new Date().toISOString(),
      rowVersion: "",
      employeeNo: this.FormEmployee.controls.EmployeeCode.value,
    };

    // Gunakan URLConstant jika sudah didefinisikan, atau string URL langsung
    this.http.post(URLConstant.ResignEmployee, reqObj, AdInsConstant.SpinnerOptions)
      .subscribe((response: any) => {
        this.toastr.successMessage("Employee resigned successfully");
        this.BackToPaging();
      });
  }
}
