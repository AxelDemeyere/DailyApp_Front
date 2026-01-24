import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {IParticipant} from '../models/IParticipant';
import {tap} from 'rxjs';

@Injectable({
  providedIn: 'root',
})

export class ParticipantService {
  protected http: HttpClient  = inject(HttpClient);
  readonly API_URL = 'http://localhost:8080/api/participants';
  public participants: WritableSignal<IParticipant[]> = signal<IParticipant[]>([]);

  getParticipants() {
    return this.http.get<IParticipant[]>(`${this.API_URL}/findAll`).pipe(
      tap(participants => this.participants.set(participants))
    );
  }

}
