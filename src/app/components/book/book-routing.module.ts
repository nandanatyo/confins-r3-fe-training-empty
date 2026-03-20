import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { BookAddComponent } from './book-add/book-add.component';
import { BookPagingComponent } from './book-paging/book-paging.component';
import { BookViewComponent } from './book-view/book-view.component';
import { BookEditComponent } from './book-edit/book-edit.component';

const routes: Routes = [
  { path: PathConstant.BOOK_PAGING, component: BookPagingComponent },
  { path: PathConstant.BOOK_ADD, component: BookAddComponent },
  { path: PathConstant.BOOK_EDIT, component: BookEditComponent },
  { path: PathConstant.BOOK_VIEW, component: BookViewComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BookRoutingModule { }
