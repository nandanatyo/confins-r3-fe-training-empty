import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GuestRoutingModule } from './guest-routing.module';
import { GuestAddComponent } from './guest-add/guest-add.component';
import { GuestEditComponent } from './guest-edit/guest-edit.component';
import { GuestViewComponent } from './guest-view/guest-view.component';
import { GuestPagingComponent } from './guest-paging/guest-paging.component';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcpagingModule } from '@adins/ucpaging';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { UcTemplateModule } from '@adins/uctemplate';
import { ReactiveFormsModule } from '@angular/forms';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UcSubsectionModule } from '@adins/uc-subsection';


@NgModule({
  declarations: [
    GuestAddComponent,
    GuestEditComponent,
    GuestViewComponent,
    GuestPagingComponent
  ],
  imports: [
    CommonModule,
    GuestRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    UclookupgenericModule,
    UcTemplateModule,
    UcShowErrorsModule,
    UcSubsectionModule,
    ReactiveFormsModule
  ]
})
export class GuestModule { }
