import { Component,Input,inject } from '@angular/core';
import {type Task} from './task.model';
// import { CardComponent } from '../../shared/card/card.component';
// import { DatePipe } from '@angular/common';
import { TaskService } from '../tasks.service';

@Component({
  selector: 'app-task',
  standalone: false,
  //imports: [CardComponent,DatePipe],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {
  @Input() task!:Task;
  //@Output() complete = new EventEmitter<string>();
  private taskService = inject(TaskService);

  onCompleteTask(){
    this.taskService.removeTask(this.task.id);

    //this.complete.emit(this.task.id);
  }
}
