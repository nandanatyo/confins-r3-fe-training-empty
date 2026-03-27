import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { NGXToastrService } from 'app/shared/services/toastr.service';
import { formatDate } from '@angular/common';
import { ReqAddEditEmployeeObj } from 'app/shared/model/employee/req-add-edit-employee-obj.model';
import { ReqEmployeeFamilyObj } from 'app/shared/model/employee/req-employee-family-obj.model';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { AdInsConstant } from 'app/shared/AdInstConstant';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { InputLookupObj } from 'app/shared/model/input-lookup-obj.model';
import { ReqListEmployeeFamilyObj } from '../../../shared/model/employee/req-list-employee-family-obj.model';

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
    EmployeeCode: [''],
    KtpNo: ['', Validators.required],
    Gender: ['', Validators.required],
    JoinDt: ['', Validators.required],
    EmployeeAddress: ['', Validators.required],
    EmployeePhoneNumber: ['', Validators.required],
    IsMarried: [false],
    RefZipcodeId: ['', Validators.required],
    ContractStatus: ['', Validators.required],

    Zipcode: [{ value: '', disabled: true }],
    Kecamatan: [{ value: '', disabled: true }],
    Kelurahan: [{ value: '', disabled: true }],
    Kota: [{ value: '', disabled: true }],

    EmployeeStatus: [''],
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
    this.route.queryParams.subscribe(params => {
      if (params["EmployeeId"]) this.EmployeeId = params["EmployeeId"];
    });
  }

  ngOnInit(): void {

    // lookup config
    this.lookupInput.urlJson = "./assets/lookup/lookupZipcodeExam.json";
    this.lookupInput.genericJson = "./assets/lookup/lookupZipcodeExam.json";
    this.lookupInput.pagingJson = "./assets/lookup/lookupZipcodeExam.json";

    if (this.EmployeeId > 0) {
      this.http.post(URLConstant.GetEmployeeData, { Id: this.EmployeeId })
        .subscribe((res: any) => {

          // patch form
          this.FormEmployee.patchValue({
            EmployeeName: res.EmployeeName,
            EmployeeCode: res.EmployeeCode,
            JoinDt: formatDate(res.JoinDt, 'yyyy-MM-dd', 'en-US'),
            KtpNo: res.KtpNo,
            EmployeeAddress: res.EmployeeAddress,
            EmployeePhoneNumber: res.EmployeePhoneNumber,
            Gender: res.Gender,
            IsMarried: res.IsMarried,
            ContractStatus: res.ContractStatus,
            EmployeeStatus: res.EmployeeStatus,
            AssignedStatus: res.AssignedStatus,
            OfficeName: res.OfficeName ?? '-',

            RefZipcodeId: res.RefZipcodeId,
            Zipcode: res.Zipcode,
            Kecamatan: res.Kecamatan,
            Kelurahan: res.Kelurahan,
            Kota: res.Kota
          });

          // bind lookup data display
          this.lookupInput.nameSelect = res.Zipcode;
          this.lookupInput.idSelect = res.RefZipcodeId;

          this.GetFormFamilyList.clear();


          // patch family list
          if (res.EmployeeFamilies?.length) {
            res.EmployeeFamilies.forEach(fam => {
              this.SetFormArray(fam);
            });
          }

        });
    }
  }

  // add edit
  AddEditEmployee() {

    if (this.FormEmployee.invalid) {
      this.FormEmployee.markAllAsTouched();
      return;
    }

    const req = new ReqAddEditEmployeeObj();
    req.ListEmployeeFamilies = new ReqListEmployeeFamilyObj();
    

    req.EmployeeId = this.EmployeeId;
    req.EmployeeName = this.FormEmployee.controls.EmployeeName.value;
    req.KtpNo = this.FormEmployee.controls.KtpNo.value;
    req.EmployeePhoneNumber = this.FormEmployee.controls.EmployeePhoneNumber.value;
    req.EmployeeCode = this.FormEmployee.controls.EmployeeCode.value;
    req.JoinDt = this.FormEmployee.controls.JoinDt.value;
    req.EmployeeAddress = this.FormEmployee.controls.EmployeeAddress.value;
    req.ContractStatus = this.FormEmployee.controls.ContractStatus.value;
    req.Gender = this.FormEmployee.controls.Gender.value;
    req.IsMarried = this.FormEmployee.controls.IsMarried.value;
    req.RefZipcodeId = this.FormEmployee.controls.RefZipcodeId.value;

    this.GetFormFamilyList.controls.forEach(x => {
      const fam = new ReqEmployeeFamilyObj();
      fam.EmployeeFamilyId = x.value.EmployeeFamilyId;
      fam.FamilyName = x.value.FamilyName;
      fam.FamilyAdress = x.value.FamilyAdress;
      fam.FamilyPhoneNumber = x.value.FamilyPhoneNumber;
      fam.RefFamilyRelationId = x.value.RefFamilyRelationId;

      req.ListEmployeeFamilies.ListEmployeeFamilyObj.push(fam);
    });

    this.http.post(URLConstant.AddEditEmployee, req, AdInsConstant.SpinnerOptions)
      .subscribe((res: any) => {
        this.toastr.successMessage(res.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
      });
  }

  // family form
  get GetFormFamilyList(): FormArray {
    return this.FormEmployee.get('FamilyList') as FormArray;
  }

  SetFormArray(fam?: any) {
    const familyForm = this.fb.group({
      EmployeeFamilyId: [fam?.EmployeeFamilyId || ''],
      FamilyName: [fam?.FamilyName || '', Validators.required],
      RefFamilyRelationId: [fam?.RefFamilyRelationId || '', Validators.required],
      FamilyAdress: [fam?.FamilyAdress || '', Validators.required],
      FamilyPhoneNumber: [fam?.FamilyPhoneNumber || '', Validators.required]
    });
    this.GetFormFamilyList.push(familyForm);
  }

  DeleteFormArray(index: number) {
    this.GetFormFamilyList.removeAt(index);
  }

  // navigation
  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
  }

  // lookup ev
  GetLookupZipcodeValue(ev) {
    this.FormEmployee.patchValue({
      RefZipcodeId: ev.RefZipcodeId,
      Zipcode: ev.Zipcode,
      Kecamatan: ev.Kecamatan,
      Kelurahan: ev.Kelurahan,
      Kota: ev.Kota
    });
  }

  ResignEmployee() {
    if (!confirm('Are you sure you want to resign this employee?')) return;

    const payload = {
      Code: this.FormEmployee.value.EmployeeCode
    };

    this.http.post<any>(URLConstant.RemoveEmployeeFromOffice, payload)
      .subscribe({
        next: (res) => {
          alert('Employee has been resigned successfully.');
          this.router.navigate(['/employee/employee-paging']);
        },
        error: (err) => {
          console.error(err);
          alert('Failed to resign employee.');
        }
      });
  }
}
