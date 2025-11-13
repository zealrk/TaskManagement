import { Component } from '@angular/core';
// import {HeaderComponent} from './header/header.component';
// import { UserComponent } from "./user/user.component";
// import { TasksComponent } from './tasks/tasks.component';
import { DUMMY_USERS } from './dummy-users';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-root',
  standalone: false, //standalone and imports are commented because we are using NgModule where standalone is not required. will give error.
  //imports: [HeaderComponent, UserComponent, TasksComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  users = DUMMY_USERS;
  selectUserId = '';
  get selectedUser()
  {
    return this.users.find(user=>user.id === this.selectUserId);
  }
  onSelectedUser(id:string){
    
    //DUMMY_USERS.find(user=>user.name === name);
    //this.users = DUMMY_USERS;
    this.selectUserId = id;
    console.log("The selected value is: "+ id);
  }
}
