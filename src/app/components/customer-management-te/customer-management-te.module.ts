import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerManagementTeRoutingModule } from './customer-management-te-routing.module';
import { CustomerManagementTePagingComponent } from './customer-management-te-paging/customer-management-te-paging.component';
import { CustomerManagementTeDetailComponent } from './customer-management-te-detail/customer-management-te-detail.component';
import { AdInsModule } from '../adins-module/adins.module';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    CustomerManagementTePagingComponent,
    CustomerManagementTeDetailComponent
  ],
  imports: [
    CommonModule,
    CustomerManagementTeRoutingModule,
    UcTemplateModule  
  ]
})
export class CustomerManagementTeModule { }
