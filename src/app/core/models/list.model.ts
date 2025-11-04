import {ParticipantModel} from './participant.model';

export interface ListModel {
  id: number;
  name: string;
  participants: ParticipantModel[]
}
