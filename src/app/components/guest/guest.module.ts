import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GuestRoutingModule } from './guest-routing.module';
import { GuestPagingComponent } from './guest-paging/guest-paging.component';
import { GuestViewComponent } from './guest-view/guest-view.component';
import { GuestAddComponent } from './guest-add/guest-add.component';
import { ReactiveFormsModule } from '@angular/forms';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { UcformModule } from '@adins/ucform';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcTemplateModule } from '@adins/uctemplate';
import { UcpagingModule } from '@adins/ucpaging';


@NgModule({
  declarations: [
    GuestPagingComponent,
    GuestViewComponent,
    GuestAddComponent
  ],
  imports: [
    CommonModule,
    GuestRoutingModule,
    UcformModule,
    UcpagingModule,
    UcviewgenericModule,
    ReactiveFormsModule,
    UcviewgenericModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UclookupgenericModule,
    UcTemplateModule
  ]
})
export class GuestModule { }
