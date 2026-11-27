import { Component } from '@angular/core';
import { Home } from './pages/home/home';
import { Footer } from './shared/footer/footer';
import { Header } from './shared/header/header';

@Component({
  selector: 'app-root',
  imports: [Home, Footer, Header],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
