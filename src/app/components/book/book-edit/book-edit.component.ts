import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-book-edit',
  templateUrl: './book-edit.component.html',
  styleUrls: ['./book-edit.component.css']
})
export class BookEditComponent implements OnInit {
  FormProduct = this.fb.group(
    {
      BookId: [0],
      BookTitle: ['', Validators.required],
      BookAuthorName: ['', Validators.required],
      BookPublisher: ['', Validators.required],
      BookCategory: ['', Validators.required],
      StockAvailable: [0, Validators.required],
      PublishDate: ['', Validators.required]
    }
  )
  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router, private route: ActivatedRoute) {

  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const bookId = params['BookId'];

      if (bookId) {
        this.getBookDetail(bookId);
      }
    });
  }

  getBookDetail(id: number): void {
    const request = { Id: id };

    this.http.post(URLConstant.GetBookByBookIdUrl, request).subscribe(
      (response: any) => {
        this.FormProduct.patchValue({
          BookId: response.BookId,
          BookTitle: response.BookTitle,
          BookAuthorName: response.BookAuthorName,
          BookPublisher: response.BookPublisher,
          BookCategory: response.BookCategory,
          StockAvailable: response.StockAvailable,
          PublishDate: response.PublishDate ? new Date(response.PublishDate).toISOString().split('T')[0] : ''
        });
      },
      (error) => {
        console.error("Error fetching book details:", error);
      }
    );
  }

  AddBook() {
    if (this.FormProduct.invalid) {
      this.FormProduct.markAllAsTouched();
      return;
    }

    const bookData = {
      BookId: this.FormProduct.value.BookId,
      BookTitle: this.FormProduct.value.BookTitle,
      BookAuthorName: this.FormProduct.value.BookAuthorName,
      BookPublisher: this.FormProduct.value.BookPublisher,
      BookCategory: this.FormProduct.value.BookCategory,
      StockAvailable: this.FormProduct.value.StockAvailable,
      PublishDate: this.FormProduct.value.PublishDate,
    }

    this.http.post(URLConstant.EditBookUrl, bookData).subscribe(
      (response: any) => {
        this.router.navigate([NavigationConstant.BOOK_PAGING], {});
      }
    )
  }

  BackToPaging() {
    this.router.navigate([NavigationConstant.BOOK_PAGING], {});
  }

}
