import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GuestRoutingModule } from './guest-routing.module';
import { GuestPagingComponent } from './guest-paging/guest-paging.component';
import { GuestViewComponent } from './guest-view/guest-view.component';
import { GuestAddComponent } from './guest-add/guest-add.component';
import { UcpagingModule } from '@adins/ucpaging';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcTemplateModule } from '@adins/uctemplate';
import { GuestDeleteComponent } from './guest-delete/guest-delete.component';


@NgModule({
  declarations: [
    GuestPagingComponent,
    GuestViewComponent,
    GuestAddComponent,
    GuestDeleteComponent
  ],
  imports: [
    CommonModule,
    GuestRoutingModule,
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
export class GuestModule { }
