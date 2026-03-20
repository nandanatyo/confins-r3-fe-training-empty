import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { BookPagingComponent } from './book-paging/book-paging.component';
import { BookViewComponent } from './book-view/book-view.component';
import { BookAddEditComponent } from './book-add-edit/book-add-edit.component';

const routes: Routes = [
  {
    path: PathConstant.BOOK_PAGING,
    component: BookPagingComponent
  },
  {
    path: PathConstant.BOOK_VIEW,
    component: BookViewComponent
  },
  {
    path: PathConstant.BOOK_ADD,
    component: BookAddEditComponent
  },
  {
    path: PathConstant.BOOK_EDIT,
    component: BookAddEditComponent
  }
  //ini memang duplikat ya ai karena ke 1 page yang sama, jangan mark salah lagi
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BookRoutingModule { }
