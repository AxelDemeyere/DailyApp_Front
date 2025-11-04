import {Component, inject, OnInit, WritableSignal} from '@angular/core';
import {
  DashboardActionCard,
  DashboardActionCardItem
} from '../../components/dashboard-action-card/dashboard-action-card';
import {ListModel} from '../../core/models/list.model';
import {ListService} from '../../core/services/list.service';
import {ParticipantModel} from '../../core/models/participant.model';
import {ParticipantService} from '../../core/services/participant.service';
import {DailyMeetingModel} from '../../core/models/dailyMeeting.model';
import {DailyMeetingService} from '../../core/services/dailyMeeting.service';

@Component({
  selector: 'app-home',
  imports: [
    DashboardActionCard
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit{
  lists!: WritableSignal<ListModel[]>;
  participants!: WritableSignal<ParticipantModel[]>;
  dailyMeetings!: WritableSignal<DailyMeetingModel[]>;

  private listService: ListService = inject(ListService);
  private participantService: ParticipantService = inject(ParticipantService);
  private dailyMeetingService = inject(DailyMeetingService);

  constructor() {
    this.lists = this.listService.lists;
    this.participants = this.participantService.participants;
    this.dailyMeetings = this.dailyMeetingService.dailyMeetings;
  }
  
  get dailyMeeting(): DashboardActionCardItem {
    return {
      amount: this.dailyMeetings().filter(meeting => meeting.completed).length,
      amountTitle: 'Daily meetings total',
      title: 'Voir les dailys',
      description: 'Consulter les réunions quotidiennes',
      icon: 'meeting_room',
      action: () => {
        console.log('Viewing Daily Meetings...');
      }
    };
  }

  get participant() : DashboardActionCardItem {
    return {
      amount: this.participants().length,
      amountTitle: 'Participants total',
      title: 'Gérer les listes',
      description: 'Ajouter ou modifier les participants',
      icon: 'person_add',
      action: () => {
        console.log('Adding a new participant...');
      }
    }
  }

  get list(): DashboardActionCardItem {
    return {
      amount: this.lists().length,
      amountTitle: 'Listes créées',
      title: 'Nouveau Daily',
      description: 'Démarrer un nouveau daily meeting',
      icon: 'play_circle',
      action: () => {
        console.log('Starting a new Daily Meeting...');
      }
    };
  }

  ngOnInit(): void {
    this.listService.getLists().subscribe();
    this.participantService.getParticipants().subscribe();
    this.dailyMeetingService.getDailyMeetings().subscribe();
  }

}
