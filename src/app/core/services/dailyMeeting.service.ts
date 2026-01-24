import {inject, Injectable, signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {tap} from 'rxjs';
import {IList} from '../models/IList';
import {IDailyMeeting} from '../models/IDailyMeeting';

@Injectable({
  providedIn: 'root',
})

export class DailyMeetingService {
  protected http: HttpClient = inject(HttpClient);
  readonly API_URL = 'http://localhost:8080/api/daily-meetings';
  public dailyMeetings = signal<IDailyMeeting[]>([]);

  getDailyMeetings() {
    return this.http.get<IDailyMeeting[]>(`${this.API_URL}/findAll`).pipe(
      tap(dailyMeetings => this.dailyMeetings.set(dailyMeetings))
    );
  }

  createDailyMeeting(dailyMeeting: IDailyMeeting) {
    return this.http.post<IDailyMeeting>(`${this.API_URL}`, dailyMeeting).pipe(
      tap(created => {
        const current = this.dailyMeetings();
        this.dailyMeetings.set([...current, created]);
      })
    );
  }

  shuffleList(list : IList): void {
    if (list && list.participants) {
      for (let i = list.participants.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list.participants[i], list.participants[j]] = [list.participants[j], list.participants[i]];
      }
    }
  }


}
