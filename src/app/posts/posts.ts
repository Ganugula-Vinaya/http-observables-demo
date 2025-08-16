import { Component, OnInit, inject } from '@angular/core';
import { Data } from '../data';//dataservice
import { catchError } from 'rxjs';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-posts',
  imports: [CommonModule],
  templateUrl: './posts.html',
  styleUrl: './posts.css'
})
export class Posts implements OnInit{
  dataservice = inject(Data);
  posts: any[] =[];

  ngOnInit():void{
    this.dataservice.getPost().pipe(
      catchError((error)=>{
        console.error('Error fetching posts:',error);
        throw error;
      })
    ).subscribe((todos)=>{
      this.posts=todos;
    })
  }

}
