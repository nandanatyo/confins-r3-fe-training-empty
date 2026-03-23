import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmployeeAddComponent } from './employee-add/employee-add.component';
import { EmployeeViewComponent } from './employee-view/employee-view.component';
import { PathConstant } from '../../shared/PathConstant';
import { EmployeePagingComponent } from './employee-paging/employee-paging.component';

const routes: Routes = [
  { path: PathConstant.EMPLOYEE_PAGING, component: EmployeePagingComponent, data: { title: 'Employee' } },
  { path: PathConstant.EMPLOYEE_VIEW, component: EmployeeViewComponent },
  { path: PathConstant.EMPLOYEE_ADD, component: EmployeeAddComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmployeeRoutingModule { }
