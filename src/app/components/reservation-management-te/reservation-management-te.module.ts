import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReservationManagementTERoutingModule } from './reservation-management-te-routing.module';
import { ReservationManagementTeDetailComponent } from './reservation-management-te-detail/reservation-management-te-detail.component';
import { ReservationManagementTePagingComponent } from './reservation-management-te-paging/reservation-management-te-paging.component';
import { ReservationManagementTeViewComponent } from './reservation-management-te-view/reservation-management-te-view.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    ReservationManagementTeDetailComponent,
    ReservationManagementTePagingComponent,
    ReservationManagementTeViewComponent
  ],
  imports: [
    CommonModule,
    ReservationManagementTERoutingModule,
    UcTemplateModule
  ]
})
export class ReservationManagementTEModule { }
