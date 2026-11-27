import { Component } from '@angular/core';
import { Conference } from '../../models/conference';
import { ORGANIZERS } from '../../data/organizers';

const [amine, sarra, youssef, leila] = ORGANIZERS;

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  conferences: Conference[] = [
    { id: 1, picture: '/image.jpg', title: 'Angular Summit', date: '10/12/2026', adress: 'Tunis, Lac 2', available_Places: 25, organizers: [amine, sarra] },
    { id: 2, picture: '/image.jpg', title: 'Intelligence Artificielle Day', date: '15/12/2026', adress: 'Sousse, Technopole', available_Places: 10, organizers: [youssef] },
    { id: 3, picture: '/image.jpg', title: 'Cloud & DevOps', date: '20/01/2027', adress: 'Sfax, Centre ville', available_Places: 0, organizers: [sarra, youssef, leila] },
    { id: 4, picture: '/image.jpg', title: 'Cybersécurité 2027', date: '05/02/2027', adress: 'Ariana, Esprit', available_Places: 40, organizers: [] },
    { id: 5, picture: '/image.jpg', title: 'Web Design Meetup', date: '18/02/2027', adress: 'Nabeul, Hammamet', available_Places: 5, organizers: [leila] },
    { id: 6, picture: '/image.jpg', title: 'Data Science Forum', date: '02/03/2027', adress: 'Monastir, Université', available_Places: 18, organizers: [amine, leila] },
  ];
}
