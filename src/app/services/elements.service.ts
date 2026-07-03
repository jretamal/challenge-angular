import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Element } from '../models/element';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ElementsService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiBaseUrl}/api/v1/elements`;

  getElements(): Observable<Element[]> {
    return this.http.get<Element[]>(this.apiUrl);
  }
}

