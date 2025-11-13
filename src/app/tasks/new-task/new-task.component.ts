import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormsModule} from '@angular/forms';
import { type NewTaskData} from '../task/task.model'
import {TaskService} from '../tasks.service'
@Component({
  selector: 'app-new-task',
  standalone: false,
  //imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})
export class NewTaskComponent {
  @Input({required:true}) userId!:string;
  @Output() close = new EventEmitter<void>();
  //@Output() add = new EventEmitter<NewTaskData>(); // since we are using services now so this add Output variable is not needed.
  private taskService = inject(TaskService);
  enteredTitle = '';//here all the three properties are bound to the two way data binding and any change in the ui will reflect here and vice versa
  enteredSummary = '';
  enteredDate = '';
  
  onCancel()
  {
    this.close.emit();
  }
  onSubmit()
  {
    //here the taskService object of the service class is calling the addTask method and passing the required parameters
    this.taskService.addTask({
      title:this.enteredTitle,
      summary:this.enteredSummary,
      date:this.enteredDate
    },this.userId)

    this.close.emit();

    //this approach is can be used if we are not using services to add the data.
    // this.add.emit({ 
    //   title:this.enteredTitle,//here all the three properties like title, summary and date are the element of the NewTaskData interface
    //   summary: this.enteredSummary,
    //   date: this.enteredDate

    // })
  }
}
