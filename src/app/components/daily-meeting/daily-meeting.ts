import {Component, Input} from '@angular/core';
import {IList} from '../../core/models/IList';

@Component({
  selector: 'app-daily-meeting',
  imports: [],
  templateUrl: './daily-meeting.html',
  styleUrl: './daily-meeting.css',
})
export class DailyMeeting {
  @Input() list!: IList | null;
}
