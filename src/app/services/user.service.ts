import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface User {
  name?: string;
  password?: string;

}


@Injectable({ providedIn: 'root' })
export class UserService {
  private base = environment.apiBaseUrl;
  constructor(private http: HttpClient) {}


  register(user: User): Observable<string> {
    return this.http.post(this.base + '/register', user, { responseType: 'text' });
  }


  login(user: User): Observable<string> {
    return this.http.post(this.base + '/login', user, { responseType: 'text' });
  }


  getAll(): Observable<User[]> {
    return this.http.get<User[]>(this.base);
  }
}
