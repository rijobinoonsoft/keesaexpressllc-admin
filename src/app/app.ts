import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideMenubar } from "./components/side-menubar/side-menubar";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('keesaexpress_admin');
}
