import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {DailyMeetingModel} from '../models/dailyMeeting.model';
import {tap} from 'rxjs';

@Injectable({
  providedIn: 'root',
})

export class DailyMeetingService {
  protected http: HttpClient = inject(HttpClient);
  readonly API_URL = 'http://localhost:8080/api/daily-meetings';
  public dailyMeetings : WritableSignal<DailyMeetingModel[]> = signal<DailyMeetingModel[]>([]);

  getDailyMeetings() {
    return this.http.get<DailyMeetingModel[]>(`${this.API_URL}/findAll`).pipe(
      tap(dailyMeetings => this.dailyMeetings.set(dailyMeetings))
    );
  }


}
