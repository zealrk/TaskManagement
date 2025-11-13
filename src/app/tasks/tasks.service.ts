import {Injectable} from '@angular/core'
import { type NewTaskData } from "./task/task.model";
@Injectable({providedIn:'root'})
export class TaskService{
    private tasks = [
        {
          id:'t1',
          userId: 'u1',
          title: 'Master Anglar',
          summary: 'Learn all the basic and advanced features of Angular and how to apply them.',
          dueDate: '2025-12-31'
        },
        {
          id:'t2',
          userId: 'u3',
          title: 'Build First Prototype',
          summary: 'Build a first prototype of a online shop website.',
          dueDate: '2025-10-31'
        },
        {
          id:'t3',
          userId: 'u3',
          title: 'Prepare issue template.',
          summary: 'Prepare and describe an issue template which will help with project management',
          dueDate: '2025-08-15'
        },
        {
          id:'t4',
          userId: 'u5',
          title: 'A path to success',
          summary: 'Steady steps daily to reach goal!',
          dueDate: '2025-08-15'
        }
    ];

    constructor()
    {
        const tasks = localStorage.getItem('tasks');
        if(tasks)
        {
            this.tasks = JSON.parse(tasks);
        }
    }
    getUserTasks(userId:string){
        return this.tasks.filter(task=>task.userId ===userId);   
    }

    addTask(taskData:NewTaskData,userId:string){
        this.tasks.unshift({
            id: new Date().getTime().toString(),
            userId:userId,
            title:taskData.title,
            summary:taskData.summary,
            dueDate:taskData.date
        })
        this.saveTask();
    }

    removeTask(id:string){
        this.tasks =  this.tasks.filter(task=>task.id !== id);
        this.saveTask();
    }

    private saveTask(){
        localStorage.setItem('tasks',JSON.stringify(this.tasks));
    }
}
