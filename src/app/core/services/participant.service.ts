import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ParticipantModel} from '../models/participant.model';
import {ListModel} from '../models/list.model';
import {tap} from 'rxjs';

@Injectable({
  providedIn: 'root',
})

export class ParticipantService {
  protected http: HttpClient  = inject(HttpClient);
  readonly API_URL = 'http://localhost:8080/api/participants';
  public participants: WritableSignal<ParticipantModel[]> = signal<ParticipantModel[]>([]);

  getParticipants() {
    return this.http.get<ParticipantModel[]>(`${this.API_URL}/findAll`).pipe(
      tap(participants => this.participants.set(participants))
    );
  }

}
