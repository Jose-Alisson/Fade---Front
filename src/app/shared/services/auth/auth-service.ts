import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private API_URL = environment.apiUrl + "/auth"
  private http = inject(HttpClient)

  public login(email?: string | null, password?: string | null){
    return this.http.post(`${this.API_URL}/login`, {
      email, password
    })
  }
}
