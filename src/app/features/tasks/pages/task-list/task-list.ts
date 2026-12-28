import { Component, computed, signal } from '@angular/core';
import { Task } from '../../../../shared/task.model';

@Component({
  imports: [],
  selector: 'app-task-list',
  styleUrl: './task-list.css',
  templateUrl: './task-list.html',
})
export class TaskList {
  tasks = signal<Task[]>([
    { id: 1, title: 'Buy bread', note: 'From the bakery near home', done: false },
    { id: 2, title: 'Call my mother', note: 'After the class', done: true },
    { id: 3, title: 'Study Angular', note: 'Signals and routing', done: false },
  ]);

  doneCount = computed(() => this.tasks().filter((t) => t.done).length);
}