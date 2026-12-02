import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';

import { Post, Records } from '../types';

@Injectable({ providedIn: 'root' })
export class PostsService {
  post$: BehaviorSubject<Post | null> = new BehaviorSubject<Post | null>(null);

  ROOT_URL = 'http://52.57.253.240:3000/api/events';

  constructor(private http: HttpClient) {}

  getPosts(): Observable<Records> {
    return this.http
      .get<Records>(this.ROOT_URL)
      .pipe(map((response) => response));
  }

  getById(id: number): Observable<Post> {
    return this.http
      .get<Post>(`http://52.57.253.240:3000/api/events/${id}.json`)
      .pipe(
        map((post: Post) => post),
        tap((post: Post) => this.post$.next(post)),
      );
  }

  updateStatus(eventId: number, status: string): Observable<Post> {
    return this.http
      .put<Post>(`${this.ROOT_URL}/${eventId}`, JSON.stringify({ status }))
      .pipe(
        tap((updated: Post) => {
          if (this.post$.value?.id === eventId) {
            this.post$.next({ ...this.post$.value, status: updated.status });
          }
        }),
      );
  }
}
