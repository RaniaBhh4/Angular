import { Organizer } from './organizer';

export class Conference {
  id!: number;
  picture!: string;
  title!: string;
  date!: string;
  adress!: string;
  available_Places!: number;
  organizers!: Organizer[];
}
