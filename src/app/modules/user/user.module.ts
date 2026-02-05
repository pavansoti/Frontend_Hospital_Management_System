import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserRoutingModule } from './user-routing.module';
import { AddPatientComponent } from './add-patient/add-patient.component';
import { UserHomeComponent } from './user-home/user-home.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { AllAppointmentsComponent } from './all-appointments/all-appointments.component';
import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
import { BookAppointmentComponent } from './book-appointment/book-appointment.component';


@NgModule({
  declarations: [
    AddPatientComponent,
    UserHomeComponent,
    AllAppointmentsComponent,
    UserDashboardComponent,
    BookAppointmentComponent,
  ],
  imports: [
    NgbModule,
    CommonModule,
    UserRoutingModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
  ]
})
export class UserModule { }
