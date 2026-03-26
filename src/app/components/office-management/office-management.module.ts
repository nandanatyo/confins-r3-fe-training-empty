import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OfficeManagementRoutingModule } from './office-management-routing.module';
import { OfficeManagementPagingComponent } from './office-management-paging/office-management-paging.component';
import { OfficeManagementViewComponent } from './office-management-view/office-management-view.component';
import { OfficeManagementDetailComponent } from './office-management-detail/office-management-detail.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    OfficeManagementPagingComponent,
    OfficeManagementViewComponent,
    OfficeManagementDetailComponent
  ],
  imports: [
    CommonModule,
    OfficeManagementRoutingModule,
    UcTemplateModule
  ]
})
export class OfficeManagementModule { }
