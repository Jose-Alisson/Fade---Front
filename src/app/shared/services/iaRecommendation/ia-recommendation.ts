import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class IaRecommendationService {

  private API_URL = environment.apiUrl + "/recommendation"
  private http = inject(HttpClient)

  generateLesson(id: string) {
    return this.http.post<any>(this.API_URL + `/lesson/${id}`, {}, {
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token')
        }
      }
    )
  }

  listByLesson(id: string){
     return this.http.get<any>(this.API_URL + `/lesson/${id}/list`, {
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token')
        }
      }
    )
  }
}
