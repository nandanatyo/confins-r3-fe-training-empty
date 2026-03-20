import { formatDate } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { AdInsHelper } from "app/shared/AdInsHelper";
import { AdInsConstant } from "app/shared/AdInstConstant";
import { URLConstant } from "app/shared/constant/URLConstant";
import { ReqAddEditBookObj } from "app/shared/model/request/book/req-add-edit-book-obj.model";
import { NavigationConstant } from "app/shared/NavigationConstant";
import { NGXToastrService } from "app/shared/services/toastr.service";

@Component({
  selector: "app-book-add-edit",
  templateUrl: "./book-add-edit.component.html",
  styleUrls: ["./book-add-edit.component.css"],
})
export class BookAddEditComponent implements OnInit {
  BookId: number = null;
  FormBook = this.fb.group({
    BookTitle: ["", Validators.required],
    BookAuthor: ["", Validators.required],
    BookPublisher: ["", Validators.required],
    BookCategory: ["", Validators.required],
    BookStock: ["", Validators.required],
    PublishDate: ["", Validators.required],
  });
  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService,
  ) {
    this.route.queryParams.subscribe((params) => {
      if (params["BookId"] != null) {
        this.BookId = params["BookId"];
      }
    });
  }

  ngOnInit(): void {
    if (this.BookId != null) {
      this.http
        .post(URLConstant.GetBookByBookId, { Id: this.BookId })
        .subscribe((res: any) => {
          this.FormBook.patchValue({
            BookTitle: res.BookTitle,
            BookAuthor: res.BookAuthorName,
            BookPublisher: res.BookPublisher,
            BookCategory: res.BookCategory,
            BookStock: res.StockAvailable,
            PublishDate: formatDate(res.PublishDate, "yyyy-MM-dd", "en-US"),
          });
        });
    }
  }

  AddEditBook() {
    let request = new ReqAddEditBookObj();
    request.BookId = this.BookId;
    request.BookTitle = this.FormBook.controls.BookTitle.value;
    request.BookAuthor = this.FormBook.controls.BookAuthor.value;
    request.BookPublisher = this.FormBook.controls.BookPublisher.value;
    request.BookCategory = this.FormBook.controls.BookCategory.value;
    request.StockAvailable = this.FormBook.controls.BookStock.value;
    request.PublishDate = this.FormBook.controls.PublishDate.value;
    this.http
      .post(URLConstant.AddEditBook, request, AdInsConstant.SpinnerOptions)
      .subscribe((response: any) => {
        this.toastr.successMessage(response.Message);
        this.BackToPaging();
      });
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_PAGING]);
  }
}
