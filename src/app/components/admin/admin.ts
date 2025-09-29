import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.html',
  styleUrls: ['./admin.css']
})
export class AdminComponent implements OnInit, AfterViewInit, OnDestroy {
  
  constructor() {
    console.log('constructor');
    // properties initialization
  }

  ngOnInit(): void {
    console.log('ngOnInit');
    // api calls
    // subscriptions
  }

  ngAfterViewInit(): void {
    console.log('ngAfterViewInit');
    // DOM manipulation
    // child component access
  }

  ngOnDestroy(): void {
    console.log('ngOnDestroy');
    // cleanup
  }
}
