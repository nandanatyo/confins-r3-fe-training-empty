import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GuestucRoutingModule } from './guestuc-routing.module';
import { GuestucPagingComponent } from './guestuc-paging/guestuc-paging.component';
import { GuestucViewComponent } from './guestuc-view/guestuc-view.component';
import { GuestucAddComponent } from './guestuc-add/guestuc-add.component';
import { UcpagingModule } from '@adins/ucpaging';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    GuestucPagingComponent,
    GuestucViewComponent,
    GuestucAddComponent
  ],
  imports: [
    CommonModule,
    GuestucRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    ReactiveFormsModule,
    FormsModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UclookupgenericModule,
    UcTemplateModule
  ]
})
export class GuestucModule { }
