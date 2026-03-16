import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PathConstant } from '../shared/PathConstant';
import { ReservationManagementTePagingComponent } from './reservation-management-te/reservation-management-te-paging/reservation-management-te-paging.component';

const routes: Routes = [
  {
    path: PathConstant.RESERVATION_TE_PAGING, component: ReservationManagementTePagingComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UIComponentsRoutingModule { }
