import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { OfficePagingComponent } from './office-paging/office-paging.component';
import { OfficeViewComponent } from './office-view/office-view.component';
import { OfficeDetailsComponent } from './office-details/office-details.component';

const routes: Routes = [
  {
    path: PathConstant.OFFICE_PAGING,
    component: OfficePagingComponent,
  },
  {
    path: PathConstant.OFFICE_VIEW,
    component: OfficeViewComponent,
  },
  {
    path: PathConstant.OFFICE_DETAILS,
    component: OfficeDetailsComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OfficeRoutingModule { }
