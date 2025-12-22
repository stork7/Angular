import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from '../../environments/environments';
import { Observable, catchError, throwError } from 'rxjs';
import { Person } from '../models/person';

@Injectable({ providedIn: 'root' })
export class PersonApiService {

  private base = `${environment.apiUrl}/persons`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Person[]> {
    return this.http
      .get<Person[]>(this.base)
      .pipe(catchError(this.handle));
  }

  getOne(id: number): Observable<Person> {
    return this.http
      .get<Person>(`${this.base}/${id}`)
      .pipe(catchError(this.handle));
  }

  create(p: Person): Observable<Person> {
    return this.http
      .post<Person>(this.base, p)
      .pipe(catchError(this.handle));
  }

  update(id: number, p: Person): Observable<Person> {
    return this.http
      .put<Person>(`${this.base}/${id}`, p)
      .pipe(catchError(this.handle));
  }

  delete(id: number): Observable<void> {
    return this.http
      .delete<void>(`${this.base}/${id}`)
      .pipe(catchError(this.handle));
  }

  private handle(err: HttpErrorResponse) {
    return throwError(() => err);
  }
}
