import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReservationTeRoutingModule } from './reservation-te-routing.module';
import { ReservationAddComponent } from './reservation-add/reservation-add.component';
import { ReservationEditComponent } from './reservation-edit/reservation-edit.component';
import { ReservationViewComponent } from './reservation-view/reservation-view.component';
import { ReservationPagingComponent } from './reservation-paging/reservation-paging.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    ReservationAddComponent,
    ReservationEditComponent,
    ReservationViewComponent,
    ReservationPagingComponent
  ],
  imports: [
    CommonModule,
    ReservationTeRoutingModule,
    UcTemplateModule
  ]
})
export class ReservationTeModule { }
