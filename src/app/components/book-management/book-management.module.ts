import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BookManagementRoutingModule } from './book-management-routing.module';
import { BookManagementPagingComponent } from './book-management-paging/book-management-paging.component';
import { BookManagementViewComponent } from './book-management-view/book-management-view.component';
import { BookManagementDetailComponent } from './book-management-detail/book-management-detail.component';
import { UcpagingModule } from '@adins/ucpaging';
import { ReactiveFormsModule } from '@angular/forms';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    BookManagementPagingComponent,
    BookManagementViewComponent,
    BookManagementDetailComponent
  ],
  imports: [
    CommonModule,
    BookManagementRoutingModule,
    UcpagingModule,
    ReactiveFormsModule,
    UcviewgenericModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UclookupgenericModule,
    UcTemplateModule
  ]
})
export class BookManagementModule { }
