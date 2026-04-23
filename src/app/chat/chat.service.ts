import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ChatService {
  private api = 'https://localhost:7231/api/chat';

  constructor(private http: HttpClient) { }

  ask(message: string) {
    return this.http.post<any>(`${this.api}/ask`, { message });
  }
}