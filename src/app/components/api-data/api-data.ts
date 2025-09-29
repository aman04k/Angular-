import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-api-data',
  imports: [],
  templateUrl: './api-data.html',
  styleUrl: './api-data.css'
})
export class ApiData {
 
 users: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    // Simple public API (JSONPlaceholder)
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/posts')
      .subscribe((data) => {
        this.users = data;
      });
  }
 
}
