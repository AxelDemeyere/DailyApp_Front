import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ListModel} from "../models/list.model";
import {tap} from "rxjs";
import {ParticipantModel} from '../models/participant.model';

@Injectable({
  providedIn: 'root',
})
export class ListService {

  private http: HttpClient = inject(HttpClient);
  public lists: WritableSignal<ListModel[]> = signal<ListModel[]>([]);
  readonly API_URL = 'http://localhost:8080/api/participant-lists';

  getLists() {
    return this.http.get<ListModel[]>(`${this.API_URL}/findAll`).pipe(
        tap(lists => this.lists.set(lists))
    )
  }

  addList(list: ListModel[]) {
    return this.http.post<ListModel>(`${this.API_URL}`, list).pipe(
        tap(created => {
          const current = this.lists();
          this.lists.set([...current, created]);
        })
    );
  }

  deleteList(id: number) {
    return this.http.delete<void>(`${this.API_URL}/${id}`).pipe(
        tap(() => {
          const current = this.lists().filter(list => list.id !== id);
          this.lists.set([...current]);
        })
    );
  }

  removeParticipantFromList(listId: number, participantId: number) {
    return this.http.delete<void>(`${this.API_URL}/${listId}/removeParticipant/${participantId}`).pipe(
        tap(() => {
          const currentLists = this.lists().map(list => {
            if (list.id === listId) {
              return {
                ...list,
                participants: list.participants.filter(p => p.id !== participantId)
              };
            }
            return list;
          });
          this.lists.set([...currentLists]);
        })
    );
  }

  addParticipantToList(listId: number, name: string) {
    return this.http.post<ListModel>(`${this.API_URL}/${listId}/addParticipant`, name).pipe(
        tap(
          created => {
            const current = this.lists();
            this.lists.set([...current, created]);
          }));
  }
}
