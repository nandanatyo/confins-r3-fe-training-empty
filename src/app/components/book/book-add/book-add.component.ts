import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { URLConstant } from '../../../shared/constant/URLConstant';

@Component({
  selector: 'app-book-add',
  templateUrl: './book-add.component.html',
  styleUrls: ['./book-add.component.css']
})
export class BookAddComponent implements OnInit {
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
  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router) {

  }

  ngOnInit(): void {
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

    this.http.post(URLConstant.AddBookUrl, bookData).subscribe(
      (response: any) => {
        this.router.navigate([NavigationConstant.BOOK_PAGING], {});
      }
    )
  }

  BackToPaging() {
    this.router.navigate([NavigationConstant.BOOK_PAGING], {});
  }

}
