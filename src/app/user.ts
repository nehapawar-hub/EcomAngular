import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  apiUrl = 'https://localhost:5001/api/account';

  constructor(private http: HttpClient) { }

  register(user: any) {
    return this.http.post(
      '${this.apiUrl}/register',
      user
    );
  }
}
