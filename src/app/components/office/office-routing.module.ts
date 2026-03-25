import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { OfficeViewComponent } from './office-view/office-view.component';
import { OfficeDetailComponent } from './office-detail/office-detail.component';
import { OfficePagingComponent } from './office-paging/office-paging.component';

const routes: Routes = [
  { path: PathConstant.OFFICE_PAGING, component: OfficePagingComponent },
  { path: PathConstant.OFFICE_DETAIL, component: OfficeDetailComponent },
  { path: PathConstant.OFFICE_VIEW, component: OfficeViewComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OfficeRoutingModule { }
