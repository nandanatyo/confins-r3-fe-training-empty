import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { EmployeeUcAddEditComponent } from './employee-uc-add-edit/employee-uc-add-edit.component';
import { EmployeeUcPagingComponent } from './employee-uc-paging/employee-uc-paging.component';
import { EmployeeUcViewComponent } from './employee-uc-view/employee-uc-view.component';

const routes: Routes = [
  {
    path: PathConstant.EMPLOYEE_UC_PAGING, component: EmployeeUcPagingComponent
  },
  {
    path: PathConstant.EMPLOYEE_UC_ADD_EDIT, component: EmployeeUcAddEditComponent
  },
  {
    path: PathConstant.EMPLOYEE_UC_VIEW, component: EmployeeUcViewComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmployeeUcRoutingModule { }
