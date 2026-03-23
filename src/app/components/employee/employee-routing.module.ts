import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { EmployeePagingComponent } from './employee-paging/employee-paging.component';
import { EmployeeViewComponent } from './employee-view/employee-view.component';
import { EmployeeAddEditComponent } from './employee-add-edit/employee-add-edit.component';

const routes: Routes = [
  {
    path: PathConstant.EMPLOYEE_PAGING,
    component: EmployeePagingComponent
  },
  {
    path: PathConstant.EMPLOYEE_VIEW,
    component: EmployeeViewComponent
  },
  {
    path: PathConstant.EMPLOYEE_ADD_EDIT,
    component: EmployeeAddEditComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmployeeRoutingModule { }
