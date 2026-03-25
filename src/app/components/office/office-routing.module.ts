import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavigationConstant } from '../../shared/NavigationConstant';
import { OfficePagingComponent } from './office-paging/office-paging.component';
import { OfficeViewComponent } from './office-view/office-view.component';
import { PathConstant } from '../../shared/PathConstant';
import { OfficeAddComponent } from './office-add/office-add.component';
import { OfficeEditComponent } from './office-edit/office-edit.component';

const routes: Routes = [
  {
    path: PathConstant.OFFICE_PAGING, component: OfficePagingComponent
  },
  {
    path: PathConstant.OFFICE_VIEW, component: OfficeViewComponent
  },
  {
    path: PathConstant.OFFICE_ADD, component: OfficeAddComponent
  },
  {
    path: PathConstant.OFFICE_EDIT, component: OfficeEditComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OfficeRoutingModule { }
