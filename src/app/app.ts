import { Component, signal } from '@angular/core';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Projects } from './components/projects/projects';
import { Skills} from './components/skills/skills';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';

@Component({
  selector: 'app-root',
  imports: [Hero,Header,Projects,Skills, About, Contact],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio');
}
