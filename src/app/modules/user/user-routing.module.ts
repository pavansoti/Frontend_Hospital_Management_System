import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserHomeComponent } from './user-home/user-home.component';
import { AddPatientComponent } from './add-patient/add-patient.component';
import { AllAppointmentsComponent } from './all-appointments/all-appointments.component';
import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
import { AboutComponent } from 'src/app/components/about/about.component';
import { FeedbackComponent } from 'src/app/components/feedback/feedback.component';
import { BookAppointmentComponent } from './book-appointment/book-appointment.component';
import { ChangePasswordComponent } from 'src/app/components/change-password/change-password.component';

const routes: Routes = [
  {
    path:"",
    component:UserDashboardComponent
  },{
    path:"view",
    component:AllAppointmentsComponent
  },{
    path:"about",
    component:AboutComponent
  },{
    path:"feedback",
    component:FeedbackComponent
  },{
    path:"book",
    component:BookAppointmentComponent
  },{
    path:"change-password",
    component:ChangePasswordComponent
  },{
    path:"book-appointment/:id",
    component:AddPatientComponent
  // },{
  //   path:":action/:specialization",
  //   component:UserHomeComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
