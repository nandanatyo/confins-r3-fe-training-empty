import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BookRoutingModule } from './book-routing.module';
import { BookPagingComponent } from './book-paging/book-paging.component';
import { BookAddComponent } from './book-add/book-add.component';
import { BookViewComponent } from './book-view/book-view.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UcpagingModule } from '@adins/ucpaging';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UcTemplateModule } from '@adins/uctemplate';
import { UcSubsectionModule } from '@adins/uc-subsection';


@NgModule({
  declarations: [
    BookPagingComponent,
    BookViewComponent,
    BookAddComponent
  ],
  imports: [
    CommonModule,
    BookRoutingModule,
    FormsModule,
    ReactiveFormsModule,

    UcpagingModule,
    UcviewgenericModule,
    UcShowErrorsModule,
    UcTemplateModule,
    UcSubsectionModule
  ]
})
export class BookModule {}
