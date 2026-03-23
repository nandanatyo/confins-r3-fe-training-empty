import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { EmployeePagingComponent } from './employee-paging/employee-paging.component';
import { EmployeeViewComponent } from './employee-view/employee-view.component';
import { EmployeeAddComponent } from './employee-add/employee-add.component';

const routes: Routes =
  [
    { path: PathConstant.EMPLOYEE_PAGING, component: EmployeePagingComponent, data: { title: 'Book' } },
    { path: PathConstant.EMPLOYEE_VIEW, component: EmployeeViewComponent },
    { path: PathConstant.EMPLOYEE_ADD, component: EmployeeAddComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmployeeRoutingModule { }
