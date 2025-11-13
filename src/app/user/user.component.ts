import { Component,signal,computed, Input,Output, EventEmitter } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';
import {type User } from './user.model'; //this shows that the 'User' is a 'type' definition.
import { CardComponent } from '../shared/card/card.component';
const randomIndex = Math.floor(Math.random()*DUMMY_USERS.length);



@Component({
  selector: 'app-user',
  standalone: false,
  //imports: [CardComponent],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
//selectedUser = DUMMY_USERS[randomIndex];
//selectedUser = signal(DUMMY_USERS[randomIndex]); //the concept of signal is used here. It helps in changing the value dynamically in the UI when any change happens in the signal method.
// constructor()
// {
//   this.selectedUser = DUMMY_USERS[randomIndex]
// }

//  get imagePath() { //the concept of getter is used here. the imagePath variable will be simply used as property variable and not as a method when using a getter.
//   return 'assets/users/'+ this.selectedUser().avatar;
//  }

//imagePath = computed(()=>'assets/users/'+this.selectedUser().avatar) //the concept of computed is used here. The value of imagePath will only change when the signal used in the function of computed will change.

// @Input({required: true}) avatar! : string; //concept of @Input() decorator is used here that helps sending data from parent to child component.
// @Input({required:true}) name!: string;
// @Input({required:true}) id!:string;

// @Input ({required:true}) user! : { //another way of using the whole object as i/p variable rather than creating single- single variables.
//   id:string;
//   avatar:string;
//   name:string;
// }
@Input({required:true}) user! : User; //other way of creating a i/p variable of Type interface/type which is declared separately.
@Input({required:true}) selected!: boolean;
@Output() select = new EventEmitter();
 get imagePath() { //the concept of getter is used here. the imagePath variable will be simply used as property variable and not as a method when using a getter.
  return 'assets/users/'+ this.user.avatar;
 }

 onSelectUser() {
  this.select.emit(this.user.id)
  // const randomIndex = Math.floor(Math.random()*DUMMY_USERS.length)
  // this.avatar = DUMMY_USERS[randomIndex].avatar;
  // this.name = DUMMY_USERS[randomIndex].name;
  // // console.log(randomIndex);
  // this.selectedUser.set(DUMMY_USERS[randomIndex]);
  
  //console.log('Button clicked!'+ randomIndex);
}
}
