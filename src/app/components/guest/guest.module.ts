import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GuestRoutingModule } from './guest-routing.module';
import { GuestPagingComponent } from './guest-paging/guest-paging.component';
import { GuestViewComponent } from './guest-view/guest-view.component';
import { GuestAddComponent } from './guest-add/guest-add.component';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { UcpagingModule } from '@adins/ucpaging';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UcTemplateModule } from '@adins/uctemplate';
import { UcSubsectionModule } from '@adins/uc-subsection';

@NgModule({
  declarations: [
    GuestPagingComponent,
    GuestViewComponent,
    GuestAddComponent
  ],
  imports: [
    CommonModule,
    GuestRoutingModule,
    FormsModule,
    ReactiveFormsModule,

    UcpagingModule,
    UcviewgenericModule,
    UclookupgenericModule,
    UcShowErrorsModule,
    UcTemplateModule,
    UcSubsectionModule
  ]
})
export class GuestModule {}