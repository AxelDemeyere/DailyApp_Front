import { Component } from '@angular/core';
import {ListSelector} from '../../components/list-selector/list-selector';
import {DailyMeeting} from '../../components/daily-meeting/daily-meeting';
import {ListService} from '../../core/services/list.service';
import {IList} from '../../core/models/IList';

@Component({
  selector: 'app-daily',
  imports: [
    ListSelector,
    DailyMeeting
  ],
  templateUrl: './daily.html',
  styleUrl: './daily.css',
})
export class Daily {

  constructor(private listService: ListService) {
  }

  selectedListId: number | null = null;
  selectedList: IList | null = null;
  selectedSpeakerId: number | null = null;
  isDailyStarted: boolean = false;

  onDataReceived(data: {listId: number, speakerId: number}): void {
    this.selectedListId = data.listId || null;
    this.selectedSpeakerId = data.speakerId || null;
    this.selectedList = this.listService.lists().find(l => l.id === this.selectedListId) || null;
  }

  onStartDaily() {
    if (this.selectedListId !== null && this.selectedSpeakerId !== null) {
      this.isDailyStarted = true;
    } else {
      console.log('Veuillez sélectionner une liste et un speaker avant de démarrer le daily.');
    }
  }
}
