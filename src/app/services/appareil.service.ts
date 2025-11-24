import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Appareil } from '../models/appareil.model';

@Injectable({
  providedIn: 'root'
})
export class AppareilService {
  apiUrl = "http://localhost:3001/api/appareils/";

  constructor(private http: HttpClient) { }

  getAppareils(): Observable<Appareil[]> {
    return this.http.get<Appareil[]>(this.apiUrl);
  }

  switchOnAll(): Observable<any> {
    return this.http.post(`${this.apiUrl}/all/on`, {});
  }

  switchOffAll(): Observable<any> {
    return this.http.post(`${this.apiUrl}/all/off`, {});
  }

  switchOne(index: number, status: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${index}`, { status });
  }
}
