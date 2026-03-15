import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OrderManagementTERoutingModule } from './order-management-te-routing.module';
import { OrderManagementTePagingComponent } from './order-management-te-paging/order-management-te-paging.component';
import { AdinsTemplateService } from 'app/shared/services/adins-template.service';
import { UcTempPagingObj } from '@adins/ucaddtotemp/lib/model/uc-temp-paging-obj.model';
import { UcTemplateModule } from '@adins/uctemplate';
import { OrderManagementTeViewComponent } from './order-management-te-view/order-management-te-view.component';
import { OrderManagementTeDetailComponent } from './order-management-te-detail/order-management-te-detail.component';


@NgModule({
  declarations: [
    OrderManagementTePagingComponent,
    OrderManagementTeViewComponent,
    OrderManagementTeDetailComponent
  ],
  imports: [
    CommonModule,
    OrderManagementTERoutingModule,
    UcTemplateModule
  ]
})
export class OrderManagementTEModule { }
