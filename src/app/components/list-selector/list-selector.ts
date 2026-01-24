import {Component, EventEmitter, OnInit, Output, WritableSignal} from '@angular/core';
import {ListService} from '../../core/services/list.service';
import {IList} from '../../core/models/IList';

@Component({
  selector: 'app-list-selector',
  imports: [],
  templateUrl: './list-selector.html',
  styleUrl: './list-selector.css',
})
export class ListSelector implements OnInit {
  @Output() data = new EventEmitter<{listId: number, speakerId: number}>();

  lists: WritableSignal<IList[]>;
  selectedList: IList | undefined;

  private selectedListId: number = 0;
  private selectedSpeakerId: number = 0;

  constructor(private listService: ListService) {
    this.lists = this.listService.lists;
  }

  ngOnInit(): void {
    this.listService.getLists().subscribe();
  }

  isListSelected = false;
  isSpeakerSelected = false;

  onSelectList(event: Event): void {
    this.isListSelected = true;
    this.selectedListId = Number((event.target as HTMLSelectElement).value);
    this.selectedList = this.lists().find(l => l.id === this.selectedListId);
    this.emitData();
  }

  onSelectSpeaker(event: Event): void {
    this.isSpeakerSelected = true;
    this.selectedSpeakerId = Number((event.target as HTMLSelectElement).value);
    this.emitData();
  }

  private emitData(): void {
    this.data.emit({
      listId: this.selectedListId,
      speakerId: this.selectedSpeakerId
    });
  }
}
