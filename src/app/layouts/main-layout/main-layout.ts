import { Component } from '@angular/core';
import { TaskList } from '../../features/tasks/pages/task-list/task-list';

@Component({
  imports: [TaskList],
  selector: 'app-main-layout',
  styleUrl: './main-layout.css',
  templateUrl: './main-layout.html',
})
export class MainLayout {}
