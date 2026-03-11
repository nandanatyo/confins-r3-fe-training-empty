import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GuestRoutingModule } from './guest-routing.module';
import { GuestViewComponent } from './guest-view/guest-view.component';
import { GuestPagingComponent } from './guest-paging/guest-paging.component';
import { GuestAddComponent } from './guest-add/guest-add.component';
import { GuestEditComponent } from './guest-edit/guest-edit.component';
import { UcpagingModule } from '@adins/ucpaging';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UclookupgenericModule } from '@adins/uclookupgeneric';


@NgModule({
  declarations: [
    GuestViewComponent,
    GuestPagingComponent,
    GuestAddComponent,
    GuestEditComponent
  ],
  imports: [
    CommonModule,
    GuestRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    FormsModule,
    ReactiveFormsModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    FormsModule,
    UclookupgenericModule
  ]
})
export class GuestModule { }
