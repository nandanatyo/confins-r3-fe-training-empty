import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BookPagingComponent } from './book-paging/book-paging.component';
import { BookViewComponent } from './book-view/book-view.component';
import { BookAddComponent } from './book-add/book-add.component';

const routes: Routes = [
  {
    path: 'BookPaging',
    component: BookPagingComponent
  },
  {
    path: 'BookAdd',
    component: BookAddComponent
  },
  {
    path: 'BookView',
    component: BookViewComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BookRoutingModule { }
