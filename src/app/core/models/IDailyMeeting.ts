import { IList } from "./IList";
import { IParticipant } from "./IParticipant";



export interface IDailyMeeting {
  id: string;
  date: string;
  listUsed: IList;
  initialSpeaker: IParticipant;
  completed: boolean;
}

