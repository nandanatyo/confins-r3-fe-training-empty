import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OfficeRoutingModule } from './office-routing.module';
import { OfficeViewComponent } from './office-view/office-view.component';
import { OfficePagingComponent } from './office-paging/office-paging.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    OfficeViewComponent,
    OfficePagingComponent
  ],
  imports: [
    CommonModule,
    OfficeRoutingModule,
    UcTemplateModule
  ]
})
export class OfficeModule { }
