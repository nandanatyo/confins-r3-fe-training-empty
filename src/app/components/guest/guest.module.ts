import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GuestRoutingModule } from './guest-routing.module';
import { GuestAddComponent } from './guest-add/guest-add.component';
import { GuestViewComponent } from './guest-view/guest-view.component';
import { GuestPagingComponent } from './guest-paging/guest-paging.component';
import { ReactiveFormsModule } from '@angular/forms';
import { UcpagingModule } from '@adins/ucpaging';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UcformModule } from '@adins/ucform';

@NgModule({
  declarations: [
    GuestPagingComponent,
    GuestAddComponent,
    GuestViewComponent
  ],
  imports: [
    CommonModule,
    GuestRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    ReactiveFormsModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UcformModule
  ]
})
export class GuestModule { }
