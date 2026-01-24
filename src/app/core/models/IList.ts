import {IParticipant} from './IParticipant';

export interface IList {
  id: number;
  name: string;
  participants: IParticipant[]
}
