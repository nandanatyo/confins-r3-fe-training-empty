import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { OfficeManagementPagingComponent } from './office-management-paging/office-management-paging.component';
import { OfficeManagementViewComponent } from './office-management-view/office-management-view.component';
import { OfficeManagementDetailComponent } from './office-management-detail/office-management-detail.component';

const routes: Routes = [
  {path: PathConstant.OFFICE_PAGING, component: OfficeManagementPagingComponent},
  {path: PathConstant.OFFICE_VIEW, component: OfficeManagementViewComponent},
  {path: PathConstant.OFFICE_DETAIL, component: OfficeManagementDetailComponent}, 
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OfficeManagementRoutingModule { }
