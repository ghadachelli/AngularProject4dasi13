import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Conference } from '../models/conference';

@Injectable({
  providedIn: 'root',
})
export class ConfServices {
  private http = inject(HttpClient);
  private url = 'http://localhost:3000/conferences';

  getlist() {
    return this.http.get<Conference[]>(this.url);
  }

  getByiD(id: number) {
    return this.http.get<Conference>(`${this.url}/${id}`);
    //return this.http.get<Conference>(this.url}/${id}`);
  }
}