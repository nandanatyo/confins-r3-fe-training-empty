import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { OfficeAddComponent } from './office-add/office-add.component';
import { OfficePagingComponent } from './office-paging/office-paging.component';
import { OfficeViewComponent } from './office-view/office-view.component';

const routes: Routes = [
  {
    path: PathConstant.OFFICE_PAGING, component: OfficePagingComponent
  },
  {
    path: PathConstant.OFFICE_VIEW, component: OfficeViewComponent
  },
  {
    path: PathConstant.OFFICE_ADD, component: OfficeAddComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OfficeRoutingModule { }
