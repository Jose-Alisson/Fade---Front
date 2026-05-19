import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  
  private API_URL = environment.apiUrl + "/users"
  private http = inject(HttpClient)
  
  public get(){
    return this.http.get<any>(this.API_URL + '/me', {
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('token')
      }
    })
  }

  public register(data: any){
     return this.http.post<any>(this.API_URL + '/create', data)
  }
}
