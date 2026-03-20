import { Component, OnInit } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { HttpClient } from "@angular/common/http";
import { NGXToastrService } from "app/shared/services/toastr.service";
import { AdInsHelper } from "app/shared/AdInsHelper";
import { AdInsConstant } from "app/shared/AdInstConstant";
import { NavigationConstant } from "app/shared/NavigationConstant";
import { URLConstant } from "app/shared/constant/URLConstant";
import { ReqAddEditBookObj } from "app/shared/model/book/req-add-edit-book-obj.model";

@Component({
  selector: "app-book-add",
  templateUrl: "./book-add.component.html",
  styleUrls: ["./book-add.component.css"],
})
export class BookAddComponent implements OnInit {
  BookId: number = 0;

  FormBook = this.fb.group({
    BookTitle: ["", Validators.required],
    BookAuthorName: ["", Validators.required],
    BookPublisher: ["", Validators.required],
    BookCategory: ["", Validators.required],
    StockAvailable: [0, Validators.required],
    PublishDate: ["", Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService
  ) {
    this.route.queryParams.subscribe((params) => {
      if (params["BookId"] != null) {
        this.BookId = params["BookId"];
      }
    });
  }

  ngOnInit(): void {
    if (this.BookId > 0) {
      this.http
        .post(URLConstant.GetBookById, { id: this.BookId })
        .subscribe((response: any) => {
          this.FormBook.patchValue({
            BookTitle: response.BookTitle,
            BookAuthorName: response.BookAuthorName,
            BookPublisher: response.BookPublisher,
            BookCategory: response.BookCategory,
            StockAvailable: response.StockAvailable,
            PublishDate: response.PublishDate,
          });
        });
    }
  }

  AddEditBook() {
    let reqObj = new ReqAddEditBookObj();

    reqObj.BookId = this.BookId;
    reqObj.BookTitle = this.FormBook.controls.BookTitle.value;
    reqObj.BookAuthorName = this.FormBook.controls.BookAuthorName.value;
    reqObj.BookPublisher = this.FormBook.controls.BookPublisher.value;
    reqObj.BookCategory = this.FormBook.controls.BookCategory.value;
    reqObj.StockAvailable = this.FormBook.controls.StockAvailable.value;
    reqObj.PublishDate = this.FormBook.controls.PublishDate.value;

    let url = this.BookId > 0
      ? URLConstant.EditBook
      : URLConstant.AddBook;

    this.http
      .post(url, reqObj, AdInsConstant.SpinnerOptions)
      .subscribe((response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [
          NavigationConstant.BOOK_PAGING,
        ]);
      });
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [
      NavigationConstant.BOOK_PAGING,
    ]);
  }
}