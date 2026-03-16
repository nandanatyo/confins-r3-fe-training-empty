import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReservationManagementTeDetailComponent } from './reservation-management-te-detail/reservation-management-te-detail.component';
import { PathConstant } from 'app/shared/PathConstant';
import { ReservationManagementTeViewComponent } from './reservation-management-te-view/reservation-management-te-view.component';
import { ReservationManagementTePagingComponent } from './reservation-management-te-paging/reservation-management-te-paging.component';

const routes: Routes = [
  {path: PathConstant.RESERVATION_PAGING, component: ReservationManagementTePagingComponent},
  {path: PathConstant.RESERVATION_VIEW, component: ReservationManagementTeViewComponent},
  {path: PathConstant.RESERVATION_ADD, component: ReservationManagementTeDetailComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReservationManagementTeRoutingModule { }
