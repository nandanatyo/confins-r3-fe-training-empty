import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReservationManagementTeRoutingModule } from './reservation-management-te-routing.module';
import { ReservationManagementPagingComponent } from './reservation-management-paging/reservation-management-paging.component';
import { ReservationManagementTeDetailComponent } from './reservation-management-te-detail/reservation-management-te-detail.component';
import { ReservationManagementTeViewComponent } from './reservation-management-te-view/reservation-management-te-view.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    ReservationManagementPagingComponent,
    ReservationManagementTeDetailComponent,
    ReservationManagementTeViewComponent
  ],
  imports: [
    CommonModule,
    ReservationManagementTeRoutingModule,
    UcTemplateModule
  ]
})
export class ReservationManagementTeModule { }
