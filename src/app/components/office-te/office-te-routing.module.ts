import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { OfficeTeAddEditComponent } from './office-te-add-edit/office-te-add-edit.component';
import { OfficeTePagingComponent } from './office-te-paging/office-te-paging.component';
import { OfficeTeViewComponent } from './office-te-view/office-te-view.component';

const routes: Routes = [
  {
    path: PathConstant.OFFICE_TE_PAGING, component: OfficeTePagingComponent
  },
  {
    path: PathConstant.OFFICE_TE_ADD_EDIT, component: OfficeTeAddEditComponent
  },
  {
    path: PathConstant.OFFICE_TE_VIEW, component: OfficeTeViewComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OfficeTeRoutingModule { }
