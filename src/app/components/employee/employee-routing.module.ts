import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { EmployeeAddComponent } from './employee-add/employee-add.component';
import { EmployeeEditComponent } from './employee-edit/employee-edit.component';
import { EmployeePagingComponent } from './employee-paging/employee-paging.component';
import { EmployeeViewComponent } from './employee-view/employee-view.component';

const routes: Routes = [
  { path: PathConstant.EMPLOYEE_PAGING, component: EmployeePagingComponent },
  { path: PathConstant.EMPLOYEE_VIEW, component: EmployeeViewComponent },
  { path: PathConstant.EMPLOYEE_ADD, component: EmployeeAddComponent },
  { path: PathConstant.EMPLOYEE_EDIT, component: EmployeeEditComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmployeeRoutingModule { }
