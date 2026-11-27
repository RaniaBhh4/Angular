import { Component } from '@angular/core';
import { Home } from './pages/home/home';
import { Footer } from './shared/footer/footer';
import { Header } from './shared/header/header';
import { OrganizerList } from './components/organizer-list/organizer-list';

@Component({
  selector: 'app-root',
  imports: [Home, Footer, Header, OrganizerList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
