import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class LessonService {

  private API_URL = environment.apiUrl + "/lessons"
  private http = inject(HttpClient)

  public create(data: any){
    return this.http.post<any>(this.API_URL + '/create', data, {
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('token')
      }
    })
  }

  public update(id: string, data: any){
     return this.http.put<any>(this.API_URL + `/${id}/update`, data, {
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('token')
      }
    })
  }

  public get(id: string){
    return this.http.get<any>(this.API_URL + `/${id}/`, {
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('token')
      }
    })
  }

  public list(title?: string | null, discipline?: string | null, tags?: string[] | null){
    return this.http.get<any>(this.API_URL  + '/', {
      params: {
        ...(title && {title}),
        ...(discipline && {discipline}),
        ...(tags?.length && { tags })
      },
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('token')
      }
    })
  }
  
  public getByAuthor(){
    return this.http.get<any>(this.API_URL + '/by-author', {
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('token')
      }
    })
  }

  public filters(){
    return this.http.get<any>(this.API_URL + '/filter', {
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('token')
      }
    })
  }
}
