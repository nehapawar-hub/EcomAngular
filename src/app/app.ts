import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Signup } from './signup/signup';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Signup],
  template: '<app-signup></app-signup>',
  templateUrl: './app.html',
  styleUrl: './app.css'

})
export class App {
  protected readonly title = signal('ecomapplication');
data = { Title: ' <h1> Welcome to Angular Application </h1> <script>alert("XSS Attack!");</script>' };
course: any;

onLogoClick() {
  alert('Angular Logo Clicked!');
}

onKeyUp(newTitle: string){
  this.data.Title = newTitle;
  alert('key up is called');
}
}
