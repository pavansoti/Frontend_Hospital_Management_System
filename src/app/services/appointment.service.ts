import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {

  appointmentBasePath = environment.BASE_PATH + 'appointment';

  constructor(private _http:HttpClient) { }

  //addPatient
  insert(patient):Observable<any>{
    return this._http.post(`${this.appointmentBasePath}/insert`,patient)
  }

  //viewAppointment
  viewAll():Observable<any>{
    return this._http.get(`${this.appointmentBasePath}/views`)
  }

  //allAppointment
  views(username):Observable<any>{
    return this._http.get(`${this.appointmentBasePath}/views/${username}`)
  }

  //checkAppointment
  viewId(id):Observable<any>{
    return this._http.get(`${this.appointmentBasePath}/view/${id}`)
  }

  //checkAppointment
  //allAppointment
  updateStatus(id,status):Observable<any>{
    return this._http.get(`${this.appointmentBasePath}/update_status/${id}/${status}`)
  }

  //viewAppointmnet
  viewsAppointmentDate(date):Observable<any>{
    return this._http.get(`${this.appointmentBasePath}/views_date/${date}`)
  }
}
