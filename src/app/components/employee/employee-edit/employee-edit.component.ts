import { Component, OnInit } from "@angular/core";
import { FormBuilder, Validators, FormArray } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { HttpClient } from "@angular/common/http";
import { NGXToastrService } from "app/shared/services/toastr.service";
import { AdInsHelper } from "app/shared/AdInsHelper";
import { NavigationConstant } from "app/shared/NavigationConstant";
import { URLConstant } from "app/shared/constant/URLConstant";
import { AdInsConstant } from "app/shared/AdInstConstant";
import { InputLookupObj } from "app/shared/model/input-lookup-obj.model";

@Component({
  selector: "app-employee-edit",
  templateUrl: "./employee-edit.component.html",
  styleUrls: ["./employee-edit.component.css"],
})
export class EmployeeEditComponent implements OnInit {
  EmployeeId: number = 0;

  lookupZipcode: InputLookupObj = new InputLookupObj();
  lookupOffice: InputLookupObj = new InputLookupObj();

  familyRelations: any[] = [];

  FormEmployee = this.fb.group({
    EmployeeId: [0],
    EmployeeCode: [""],
    EmployeeName: [""],
    KtpNo: [""],
    Married: [true],
    Gender: ["M"],
    JoinDate: [""],
    Address: [""],
    PhoneNumber: [""],
    Zipcode: [""],
    Kecamatan: [""],
    Kelurahan: [""],
    Kota: [""],
    RefZipcodeId: [0],
    OfficeId: [null],
    AssignedStatus: [""],
    EmployeeStatus: [""],
    ContractStatus: [""],
    Families: this.fb.array([]),
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService,
  ) {
    this.route.queryParams.subscribe((params) => {
      this.EmployeeId = params["EmployeeId"];
    });
  }

  ngOnInit(): void {
    // Lookup Zipcode
    this.lookupZipcode.urlJson = "./assets/lookup/zipcode/lookupZipcode.json";
    this.lookupZipcode.genericJson =
      "./assets/lookup/zipcode/lookupZipcode.json";
    this.lookupZipcode.pagingJson =
      "./assets/lookup/zipcode/lookupZipcode.json";

    // Lookup Office
    this.lookupOffice.urlJson = "./assets/lookup/office/lookupOffice.json";
    this.lookupOffice.genericJson = "./assets/lookup/office/lookupOffice.json";
    this.lookupOffice.pagingJson = "./assets/lookup/office/lookupOffice.json";

    // Load Family Relation Dropdown
    this.http
      .post(
        "http://localhost:5001/v1/RefFamilyRelation/GetAllFamilyRelations",
        {},
      )
      .subscribe((res: any) => {
        this.familyRelations = res.FamilyRelations;
      });

    // Load Employee Data
    this.LoadEmployee();
  }

  // ===== FORM ARRAY =====
  get Families(): FormArray {
    return this.FormEmployee.get("Families") as FormArray;
  }

  AddFamily() {
    this.Families.push(
      this.fb.group({
        EmployeeFamilyId: [0],
        FamilyName: [""],
        RefFamilyRelationId: [null],
        FamilyAddress: [""],
        FamilyPhoneNumber: [""],
      }),
    );
  }

  DeleteFamily(index: number) {
    this.Families.removeAt(index);
  }

  // ===== LOAD EMPLOYEE =====
  LoadEmployee() {
    this.http
      .post(URLConstant.GetEmployeeByEmployeeId, { Id: this.EmployeeId })
      .subscribe((res: any) => {
        let joinDate = res.JoinDate
          ? new Date(res.JoinDate).toISOString().substring(0, 10)
          : "";

        this.FormEmployee.patchValue({
          EmployeeId: res.EmployeeId,
          EmployeeCode: res.EmployeeCode,
          EmployeeName: res.EmployeeName,
          KtpNo: res.KtpNo,
          Married: res.Married,
          Gender: res.Gender,
          JoinDate: joinDate,
          Address: res.Address,
          PhoneNumber: res.PhoneNumber,
          Zipcode: res.Zipcode,
          Kecamatan: res.Kecamatan,
          Kelurahan: res.Kelurahan,
          Kota: res.Kota,
          RefZipcodeId: res.RefZipcodeId,
          OfficeId: res.OfficeId,
          AssignedStatus: res.AssignedStatus,
          EmployeeStatus: res.EmployeeStatus,
          ContractStatus: res.ContractStatus,
        });

        // Set lookup zipcode display
        this.lookupZipcode.nameSelect = res.Zipcode;
        this.lookupZipcode.jsonSelect = { Zipcode: res.Zipcode };

        this.lookupOffice.nameSelect = res.OfficeName;
        this.lookupOffice.jsonSelect = {
          OfficeId: res.OfficeId,
          OfficeName: res.OfficeName,
        };

        // Load Families
        this.Families.clear();

        res.Families.forEach((f) => {
          this.Families.push(
            this.fb.group({
              EmployeeFamilyId: [f.EmployeeFamilyId],
              FamilyName: [f.FamilyName],
              RefFamilyRelationId: [f.RefFamilyRelationId],
              FamilyAddress: [f.FamilyAddress],
              FamilyPhoneNumber: [f.FamilyPhoneNumber],
            }),
          );
        });
      });
  }

  // ===== LOOKUP ZIPCODE =====
  GetLookupZipcodeValue(ev) {
    this.FormEmployee.patchValue({
      Zipcode: ev.Zipcode,
      Kecamatan: ev.Kecamatan,
      Kelurahan: ev.Kelurahan,
      Kota: ev.City,
      RefZipcodeId: ev.RefZipcodeId,
    });
  }

  GetLookupOfficeValue(ev) {
    this.FormEmployee.patchValue({
      OfficeId: ev.OfficeId,
    });
  }

  // ===== SAVE EDIT =====
  SaveEmployee() {
    let reqObj: any = this.FormEmployee.value;

    reqObj.AssignedStatus = this.FormEmployee.controls.AssignedStatus.value;
    reqObj.EmployeeStatus = this.FormEmployee.controls.EmployeeStatus.value;
    reqObj.OfficeId = this.FormEmployee.controls.OfficeId.value;

    this.http
      .post(URLConstant.EditEmployee, reqObj, AdInsConstant.SpinnerOptions)
      .subscribe((response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [
          NavigationConstant.EMPLOYEE_PAGING,
        ]);
      });
  }

  ResignEmployee() {
    if (!confirm("Are you sure want to resign this employee?")) return;

    let reqObj: any = {
      requestDateTime: new Date().toISOString(),
      rowVersion: "",
      employeeNo: this.FormEmployee.controls.EmployeeCode.value,
    };

    this.http
      .post(
        "http://localhost:5001/v1/Employee/DeleteAttendance",
        reqObj,
        AdInsConstant.SpinnerOptions,
      )
      .subscribe((response: any) => {
        this.toastr.successMessage("Employee resigned successfully");
        AdInsHelper.RedirectUrl(this.router, [
          NavigationConstant.EMPLOYEE_PAGING,
        ]);
        this.BackToPaging();
      });
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
  }
}
