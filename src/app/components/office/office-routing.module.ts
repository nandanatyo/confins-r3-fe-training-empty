import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavigationConstant } from '../../shared/NavigationConstant';
import { OfficePagingComponent } from './office-paging/office-paging.component';
import { OfficeViewComponent } from './office-view/office-view.component';
import { PathConstant } from '../../shared/PathConstant';

const routes: Routes = [
  {
    path: PathConstant.OFFICE_PAGING, component: OfficePagingComponent
  },
  {
    path: PathConstant.OFFICE_VIEW, component: OfficeViewComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OfficeRoutingModule { }
