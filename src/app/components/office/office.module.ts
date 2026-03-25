import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OfficeRoutingModule } from './office-routing.module';
import { OfficePagingComponent } from './office-paging/office-paging.component';
import { OfficeViewComponent } from './office-view/office-view.component';
import { UcTemplateModule } from '@adins/uctemplate';
import { OfficeAddComponent } from './office-add/office-add.component';
import { OfficeEditComponent } from './office-edit/office-edit.component';


@NgModule({
  declarations: [
    OfficePagingComponent,
    OfficeViewComponent,
    OfficeAddComponent,
    OfficeEditComponent
  ],
  imports: [
    CommonModule,
    OfficeRoutingModule,
    UcTemplateModule
  ]
})
export class OfficeModule { }
