import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ApiData } from './components/api-data/api-data';
import { HttpClientModule } from '@angular/common/http';
// import { DataBinding } from './components/data-binding/data-binding';
// import { User } from './components/user/user';
// import { Admin } from './components/admin/admin';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ApiData, HttpClientModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Angular2.0');
}
