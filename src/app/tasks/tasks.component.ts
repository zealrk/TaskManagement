import { Component,EventEmitter,Input,Output } from '@angular/core';
import { TaskComponent} from './task/task.component';
// import { NewTaskComponent } from './new-task/new-task.component';
// import { NewTaskData } from './task/task.model';
import { TaskService } from './tasks.service';

@Component({
  selector: 'app-tasks',
  standalone: false,
  //imports: [TaskComponent,NewTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
  @Input({required:true}) name?: string;
  @Input({required:true}) userId!: string;
  isTaskAdditionSelected = false; 
  
  constructor(private tasksService: TaskService){}

  get selectedUsersTask(){
    return this.tasksService.getUserTasks(this.userId);
  }

  //this is no longer used here as the same task in done using the services in the task.component.ts
  // onCompleteTask(id:string){ 
  //   this.tasksService.removeTask(id);
  // }

  onTaskAddition()
  {
    this.isTaskAdditionSelected = true;
  }
  onCloseAddTask()
  {
    this.isTaskAdditionSelected = false;
  }
}
