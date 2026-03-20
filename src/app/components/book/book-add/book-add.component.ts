import { HttpClient } from "@angular/common/http";
import { FormBuilder, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { URLConstant } from "app/shared/constant/URLConstant";
import { NavigationConstant } from "app/shared/NavigationConstant";
import { NGXToastrService } from "app/shared/services/toastr.service";
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-book-add',
  templateUrl: './book-add.component.html',
  styleUrls: ['./book-add.component.css']
})
export class BookAddComponent implements OnInit {

  BookId: number = 0;

  FormBook = this.fb.group({
    BookTitle: ["", Validators.required],
    BookAuthor: ["", Validators.required],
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
    this.route.queryParams.subscribe(params => {
      if (params["BookId"]) {
        this.BookId = params["BookId"];
      }
    });
  }

  ngOnInit(): void {
    if (this.BookId > 0) {
      this.http.post(URLConstant.GetBookById, { Id: this.BookId })
        .subscribe((res: any) => {

          // 🔥 FIX DATE (biar masuk ke input type=date)
          res.PublishDate = res.PublishDate?.split('T')[0];

          this.FormBook.patchValue(res);
        });
    }
  }

  Save() {

    let formValue = this.FormBook.value;

    // 🔥 FIX DATE ke ISO (backend butuh ini)
    let publishDateISO = new Date(formValue.PublishDate).toISOString();

    let req: any = {
      bookId: this.BookId,
      bookTitle: formValue.BookTitle,
      bookAuthor: formValue.BookAuthor,
      bookPublisher: formValue.BookPublisher,
      bookCategory: formValue.BookCategory,
      stockAvailable: formValue.StockAvailable,
      publishDate: publishDateISO
    };

    let url = this.BookId > 0
      ? URLConstant.EditBook
      : URLConstant.AddBook;

    this.http.post(url, req)
      .subscribe((res: any) => {
        this.toastr.successMessage(res.Message || "Success");
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_PAGING]);
      });
  }

  Back() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_PAGING]);
  }
}