import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReservationManagementTeRoutingModule } from './reservation-management-te-routing.module';
import { ReservationManagementTePagingComponent } from './reservation-management-te-paging/reservation-management-te-paging.component';
import { ReservationManagementTeViewComponent } from './reservation-management-te-view/reservation-management-te-view.component';
import { ReservationManagementTeDetailComponent } from './reservation-management-te-detail/reservation-management-te-detail.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    ReservationManagementTePagingComponent,
    ReservationManagementTeViewComponent,
    ReservationManagementTeDetailComponent
  ],
  imports: [
    CommonModule,
    ReservationManagementTeRoutingModule,
    UcTemplateModule
  ]
})
export class ReservationManagementTeModule { }
