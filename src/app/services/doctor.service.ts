
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Doctor } from '../classes/doctor';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DoctorService {

  doctorBasePath = environment.BASE_PATH + 'doctor';

  constructor(private _http:HttpClient) { }

  //addAdmin
  insert(doctor):Observable<any>{
    return this._http.post(`${this.doctorBasePath}/insert`, doctor)
  }

  //viewDoctor
  views():Observable<any>{
    return this._http.get(`${this.doctorBasePath}/views`)
  }

  //checkAppointment
  view(id):Observable<any>{
    return this._http.get(`${this.doctorBasePath}/view/${id}`)
  }

  //deleteDoctor
  delete(id):Observable<any>{
    return this._http.delete(`${this.doctorBasePath}/delete/${id}`)
  }
  
  //updateDoctor
  update(id,doctor):Observable<any>{
    return this._http.patch(`${this.doctorBasePath}/update/${id}`,doctor)
  }

  //userHome
  getSpecializations():Observable<any>{
    return this._http.get(`${this.doctorBasePath}/specialization`)
  }

  //bookAppointment
  viewsSpecializaions(specialization){
    return this._http.get(`${this.doctorBasePath}/specialization/${specialization}`)
  }
}
