import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReservationTeRoutingModule } from './reservation-te-routing.module';
import { ReservationTePagingComponent } from './reservation-te-paging/reservation-te-paging.component';
import { UcTemplateModule } from '@adins/uctemplate';
import { ReservationTeViewComponent } from './reservation-te-view/reservation-te-view.component';
import { ReservationTeDetailComponent } from './reservation-te-detail/reservation-te-detail.component';



@NgModule({
  declarations: [
    ReservationTePagingComponent,
    ReservationTeViewComponent,
    ReservationTeDetailComponent,

  ],
  imports: [
    CommonModule,
    ReservationTeRoutingModule,
    UcTemplateModule
  ]
})
export class ReservationTeModule { }
