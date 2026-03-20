import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { AdInsHelper } from "app/shared/AdInsHelper";
import { URLConstant } from "app/shared/constant/URLConstant";
import { UcPagingObj } from "app/shared/model/uc-paging-obj.model";
import { NavigationConstant } from "app/shared/NavigationConstant";

@Component({
  selector: "app-book-paging",
  templateUrl: "./book-paging.component.html",
  styleUrls: ["./book-paging.component.css"],
})
export class BookPagingComponent implements OnInit {
  inputPagingObj: UcPagingObj = new UcPagingObj();

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.inputPagingObj._url = "./assets/ucpaging/book/searchBook.json";
    this.inputPagingObj.pagingJson = "./assets/ucpaging/book/searchBook.json";
    this.inputPagingObj.deleteUrl = URLConstant.DeleteBook;
  }

  Add() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_ADD]);
  }
}
