import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { FormBuilder } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { PathConstant } from "app/shared/PathConstant";
import { NGXToastrService } from "app/shared/services/toastr.service";

@Component({
  selector: "app-detail-add-other-transaction",
  templateUrl: "./detail-add-other-transaction.component.html",
  styleUrls: [],
})
export class DetailAddOtherTransactionComponent implements OnInit {
  PrevData: any;
  Form2 = this.fb.group({});
  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService,
  ) {}
  ngOnInit(): void {
    const nav = this.router.getCurrentNavigation();
    this.PrevData = nav?.extras.state?.data;
    if (!this.PrevData) {
      this.PrevData = history.state.data;
    }
    console.log("data", this.PrevData);
  }
  PrevPage() {
    this.router.navigate([".."], {
      state: { data: this.PrevData },
      relativeTo: this.route,
    });
  }
  Add() {}
}
