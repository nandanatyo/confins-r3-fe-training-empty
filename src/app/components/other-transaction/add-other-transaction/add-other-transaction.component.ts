import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { URLConstant } from "app/shared/constant/URLConstant";
import { value } from "app/shared/data/dropdowns";
import { PathConstant } from "app/shared/PathConstant";
import { NGXToastrService } from "app/shared/services/toastr.service";
@Component({
  selector: "app-add-other-transaction",
  templateUrl: "./add-other-transaction.component.html",
  styleUrls: ["./add-other-transaction.component.css"],
})
export class AddOtherTransactionComponent implements OnInit {
  TransactionTypes: any[] = [
    {
      key: "OTH_DISB",
      value: "Other Disburse",
    },
    {
      key: "OTH_RCV",
      value: "Other Receive",
    },
  ];
  WayPayments: any[] = [
    {
      key: "BANK",
      value: "BANK",
    },
    {
      key: "CASH",
      value: "CASH",
    },
  ];
  OfficeBankAccounts: any[] = [];
  Form1 = this.fb.group({
    TransactionType: ["", Validators.required],
    WayOfPayment: ["", Validators.required],
    OfficeBankAccount: ["", Validators.required],
    TransactionAmount: ["", Validators.required],
    ValueDate: ["", Validators.required],
    ReferenceNo: ["", Validators.required],
    Notes: [""],
  });
  ReturnedData: any;
  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService,
  ) {}

  ngOnInit(): void {
    const officeBankCtrl = this.Form1.get("OfficeBankAccount");
    const wayPaymentCtrl = this.Form1.get("WayOfPayment");
    const nav = this.router.getCurrentNavigation();
    this.ReturnedData = nav?.extras.state?.data;
    if (!this.ReturnedData) {
      this.ReturnedData = history.state.data;
    }
    officeBankCtrl?.disable({ emitEvent: false });
    wayPaymentCtrl?.valueChanges.subscribe((value) => {
      console.log("WayOfPayment changed:", value);
      officeBankCtrl?.reset("", { emitEvent: false });
      officeBankCtrl?.disable({ emitEvent: false });
      if (value) {
        this.LoadDropwdownOfficeAcc(value.value);
      } else {
        this.OfficeBankAccounts = [];
      }
    });
    if (this.ReturnedData) {
      officeBankCtrl?.enable({ emitEvent: false });
      const way = this.WayPayments.find(
        (x) => x.key === this.ReturnedData.WayOfPayment?.key,
      );
      this.Form1.patchValue({
        TransactionType: this.TransactionTypes.find(
          (x) => x.key === this.ReturnedData.TransactionType.key,
        ),
        WayOfPayment: way,
        TransactionAmount: this.ReturnedData.TransactionAmount,
        ValueDate: this.ReturnedData.ValueDate,
        ReferenceNo: this.ReturnedData.ReferenceNo,
        Notes: this.ReturnedData.Notes,
      });
      if(way){
        this.LoadDropwdownOfficeAcc(way.key);
      }
      officeBankCtrl?.disable({ emitEvent: false });
    }
  }

  LoadDropwdownOfficeAcc(code: string) {
    this.http
      .post(URLConstant.GetOfficeBankAccDropdown, {
        Code: code,
      })
      .subscribe((res: any) => {
        this.OfficeBankAccounts = res.DropdownOfficeBankAcc;
        this.Form1.get("OfficeBankAccount")?.enable({ emitEvent: false });
        if (this.ReturnedData?.OfficeBankAccount) {
          this.Form1.patchValue({
            OfficeBankAccount: this.OfficeBankAccounts.find(
              (x) =>
                x.OfficeBankId ===
                this.ReturnedData.OfficeBankAccount.OfficeBankId,
            ),
          });
        }
      });
  }

  NextPage() {
    console.log(this.Form1);
    if (this.Form1.invalid) {
      this.Form1.markAllAsTouched();
      return;
    }
    const valueDate = new Date(this.Form1.controls.ValueDate.value);
    if (valueDate.getTime() > Date.now()) {
      this.toastr.errorMessage("Value Date cannot be higher than today");
      return;
    }
    this.router.navigate([PathConstant.DETAIL], {
      state: {
        data: this.Form1.value,
      },
      relativeTo: this.route,
    });
  }
}
