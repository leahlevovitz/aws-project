import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // אם את משתמשת ב-ngFor הישן
import { RouterModule, Router, Event } from '@angular/router';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App{
  constructor(private router: Router) {
    // Diagnostic: log router events to help trace why navigation goes to the list
    this.router.events.subscribe((e: Event) => console.log('ROUTER EVENT ->', e));
  }
} 