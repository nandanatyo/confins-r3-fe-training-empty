import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReservationPagingComponent } from './reservation-paging/reservation-paging.component';
import { ReservationViewComponent } from './reservation-view/reservation-view.component';
import { ReservationDetailsComponent } from './reservation-details/reservation-details.component';
import { PathConstant } from 'app/shared/PathConstant';

const routes: Routes = [
  {path: PathConstant.RESERVATION_PAGING, component: ReservationPagingComponent},
  {path: PathConstant.RESERVATION_VIEW, component: ReservationViewComponent},
  {path: PathConstant.RESERVATION_DETAILS, component: ReservationDetailsComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReservationRoutingModule { }
