import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { EmployeePagingComponent } from './employee-paging/employee-paging.component';
import { EmployeeDetailComponent } from './employee-detail/employee-detail.component';
import { EmployeeViewComponent } from './employee-view/employee-view.component';

const routes: Routes = [
  {path: PathConstant.EMPLOYEE_PAGING, component:EmployeePagingComponent},
  {path: PathConstant.EMPLOYEE_VIEW, component:EmployeeViewComponent},
  {path: PathConstant.EMPLOYEE_DETAIL, component:EmployeeDetailComponent},

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmployeeRoutingModule { }
