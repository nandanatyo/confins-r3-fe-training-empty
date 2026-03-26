import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { FormArray, FormBuilder, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { AdInsHelper } from "app/shared/AdInsHelper";
import { AdInsConstant } from "app/shared/AdInstConstant";
import { URLConstant } from "app/shared/constant/URLConstant";
import { InputLookupObj } from "app/shared/model/input-lookup-obj.model";
import { ReqAddEditEmployeeObj } from "app/shared/model/request/req-add-edit-employee-obj.model";
import { ReqEmployeeFamilyObj } from "app/shared/model/request/req-employee-family-obj.model";
import { NavigationConstant } from "app/shared/NavigationConstant";
import { NGXToastrService } from "app/shared/services/toastr.service";

@Component({
  selector: "app-employee-add-edit",
  templateUrl: "./employee-add-edit.component.html",
  styleUrls: ["./employee-add-edit.component.css"],
})
export class EmployeeAddEditComponent implements OnInit {
  EmployeeCode: string = "";
  IsEdit: boolean = false;
  IsAssigned: boolean = false;
  ListFamilyInformation: any[] = [];
  LookupInput: InputLookupObj = new InputLookupObj();
  RequestObj: any;
  ContractStatuses = [
    {
      key: "Intern",
      value: "Intern",
    },
    {
      key: "Tetap",
      value: "Tetap",
    },
    {
      key: "Kontrak",
      value: "Kontrak",
    },
  ];
  FamilyRelations = [];
  FormEmployee = this.fb.group({
    EmployeeName: ["", Validators.required],
    IsMarried: [true],
    JoinDate: ["", Validators.required],
    PhoneNumber: ["", Validators.required],
    Kecamatan: [""],
    Kota: [""],
    KtpNumber: ["", Validators.required],
    Gender: ["M", Validators.required],
    Address: ["", Validators.required],
    Zipcode: ["", Validators.required],
    ZipcodeId: [null, Validators.required],
    Kelurahan: [""],
    ContractStatus: ["", Validators.required],
    FamilyInfoList: this.fb.array([]),
    EmployeeCode: [""],
    EmployeeStatus: [""],
    AssignedStatus: [""],
    OfficePlacement: [""],
  });
  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService,
  ) {
    this.route.queryParams.subscribe((params) => {
      if (params["EmployeeCode"] != null) {
        this.EmployeeCode = params["EmployeeCode"];
      }
    });
  }

  ngOnInit(): void {
    this.http
      .post(URLConstant.GetListFamilyRelation, {})
      .subscribe((res: any) => {
        this.FamilyRelations = res;
      });
    this.LookupInput.urlJson =
      "./assets/uclookup/zipcode/lookupZipcodeExam.json";
    this.LookupInput.genericJson =
      "./assets/uclookup/zipcode/lookupZipcodeExam.json";
    this.LookupInput.pagingJson =
      "./assets/uclookup/zipcode/lookupZipcodeExam.json";
    if (this.EmployeeCode && this.EmployeeCode.trim() !== "") {
      this.IsEdit = true;
      this.http
        .post(URLConstant.GetEmployee, {
          Code: this.EmployeeCode,
        })
        .subscribe((res: any) => {
          if (
            res.AssignedStatus === "Assigned" &&
            res.OfficePlacement !== "-"
          ) {
            this.IsAssigned = true;
          }
          this.FormEmployee.patchValue({
            EmployeeCode: res.EmployeeCode,
            EmployeeName: res.EmployeeName,
            IsMarried: res.IsMarried,
            JoinDate: new Date(res.JoinDate).toISOString().split("T")[0],
            PhoneNumber: res.PhoneNumber,
            Kecamatan: res.Kecamatan,
            Kota: res.Kota,
            KtpNumber: res.KtpNumber,
            Gender: res.Gender,
            Address: res.Address,
            Zipcode: res.Zipcode,
            ZipcodeId: res.ZipcodeId,
            Kelurahan: res.Kelurahan,
            ContractStatus: res.ContractStatus,
            EmployeeStatus: res.EmployeeStatus,
            AssignedStatus: res.AssignedStatus,
            OfficePlacement: res.OfficePlacement,
          });
          this.LookupInput.nameSelect = res.Zipcode;
          this.LookupInput.idSelect = res.ZipcodeId;
          if (res.FamilyInformationList?.length > 0) {
            this.FormFamilyInfoList.clear();
            res.FamilyInformationList.forEach((e) => {
              this.FormFamilyInfoList.push(
                this.fb.group({
                  FamilyName: [e.FamilyName, Validators.required],
                  RefFamilyRelationId: [
                    e.FamilyRelationId,
                    Validators.required,
                  ],
                  FamilyAddress: [e.Address, Validators.required],
                  PhoneNumber: [e.PhoneNumber, Validators.required],
                }),
              );
            });
          }
        });
      this.FormEmployee.get("EmployeeCode")?.addValidators(Validators.required);
      this.FormEmployee.get("EmployeeStatus")?.addValidators(
        Validators.required,
      );
      this.FormEmployee.get("AssignedStatus")?.addValidators(
        Validators.required,
      );
      this.FormEmployee.get("OfficePlacement")?.addValidators(
        Validators.required,
      );
    }
    this.FormEmployee.get("EmployeeCode")?.disable();
    this.FormEmployee.get("EmployeeStatus")?.disable();
    this.FormEmployee.get("AssignedStatus")?.disable();
    this.FormEmployee.get("OfficePlacement")?.disable();
    this.FormEmployee.get("Kecamatan")?.disable();
    this.FormEmployee.get("Kota")?.disable();
    this.FormEmployee.get("Kelurahan")?.disable();
  }

  AddEditEmployee(): void {
    if (this.FormEmployee.invalid) {
      console.log(this.FormEmployee);
      return;
    }

    let reqObj: ReqAddEditEmployeeObj = new ReqAddEditEmployeeObj();
    const form = this.FormEmployee.controls;
    reqObj.EmployeeCode = this.EmployeeCode;
    reqObj.EmployeeName = form.EmployeeName.value;
    reqObj.IsMarried = form.IsMarried.value;
    reqObj.JoinDate = form.JoinDate.value;
    reqObj.PhoneNumber = form.PhoneNumber.value;
    reqObj.KtpNo = form.KtpNumber.value;
    reqObj.Gender = form.Gender.value;
    reqObj.Address = form.Address.value;
    reqObj.ZipcodeId = form.ZipcodeId.value;
    reqObj.ContractStatus = form.ContractStatus.value;
    form.FamilyInfoList?.value?.forEach((e: any) => {
      let info: ReqEmployeeFamilyObj = new ReqEmployeeFamilyObj();
      info.FamilyName = e.FamilyName;
      info.FamilyRelationId = e.RefFamilyRelationId;
      info.FamilyAddress = e.FamilyAddress;
      info.PhoneNumber = e.PhoneNumber;
      reqObj.FamilyInformationList.push(info);
    });

    this.http
      .post(URLConstant.AddEditEmployee, reqObj, AdInsConstant.SpinnerOptions)
      .subscribe((res: any) => {
        this.toastr.successMessage(res.Message);
        this.BackToPaging();
      });
    if (!this.IsEdit) {
      this.http.post(URLConstant.AddAttendance, {
        requestDateTime: new Date().toISOString(),
        rowVersion: "",
        employeeNo: reqObj.EmployeeCode,
        employeeName: reqObj.EmployeeName,
      }).subscribe();
    }
  }

  GetLookupZipcodeValue(ev) {
    console.log(ev);
    this.FormEmployee.patchValue({
      ZipcodeId: ev.ZipcodeId,
      Kecamatan: ev.Kecamatan,
      Kota: ev.Kota,
      Kelurahan: ev.Kelurahan,
      Zipcode: ev.Zipcode,
    });
  }

  get FormFamilyInfoList(): FormArray {
    return this.FormEmployee.get("FamilyInfoList") as FormArray;
  }

  AddFamily() {
    const FamilyForm = this.fb.group({
      FamilyName: ["", Validators.required],
      RefFamilyRelationId: ["", Validators.required],
      FamilyAddress: ["", Validators.required],
      PhoneNumber: ["", Validators.required],
    });
    this.FormFamilyInfoList.push(FamilyForm);

    console.log(this.FormEmployee);
  }

  RemoveFamily(index: number) {
    this.FormFamilyInfoList.removeAt(index);
  }

  Resign() {
    this.http
      .post(
        URLConstant.Resign,
        {
          Code: this.EmployeeCode,
        },
        AdInsConstant.SpinnerOptions,
      )
      .subscribe((res: any) => {
        this.toastr.successMessage(res.Message);
        this.BackToPaging();
      });
    this.http.post(URLConstant.DeleteAttendance, {
      requestDateTime: new Date().toISOString(),
      rowVersion: "",
      employeeNo: this.EmployeeCode,
    }).subscribe();
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
  }
}
