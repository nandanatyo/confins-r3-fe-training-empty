import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { ReservationManagementTePagingComponent } from './reservation-management-te-paging/reservation-management-te-paging.component';
import { ReservationManagementTeViewComponent } from './reservation-management-te-view/reservation-management-te-view.component';
import { ReservationManagementTeDetailComponent } from './reservation-management-te-detail/reservation-management-te-detail.component';

const routes: Routes = [
  {
    path: PathConstant.RESERVATION_MANAGEMENT_TE_PAGING, component: ReservationManagementTePagingComponent
  },
  {
    path: PathConstant.RESERVATION_MANAGEMENT_TE_VIEW, component: ReservationManagementTeViewComponent
  },
  {
    path: PathConstant.RESERVATION_MANAGEMENT_TE_DETAIL, component: ReservationManagementTeDetailComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReservationManagementTeRoutingModule { }
