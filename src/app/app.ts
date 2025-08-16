import { Component, signal } from '@angular/core';
import {Data} from './data';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule,FormGroup,FormControl } from '@angular/forms';
@Component({
  selector: 'app-root',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'http_obeserables_demo';

   users: any[] = [];

  userForm = new FormGroup({
    name: new FormControl(''),
    email: new FormControl('')
  });

  constructor(private dataService: Data) {}

  ngOnInit() {
    this.dataService.getPost().subscribe(data => this.users = data);
  }

  onSubmit() {
    console.log('Form submitted:', this.userForm.value);
    const newUser = this.userForm.value; // Get the form values
    this.users.push(newUser);  // Add new user to the list
    this.userForm.reset();  // This resets the form
    // this.userForm.setValue({ name: '', email: '' }); // Reset form fields

  }
}
