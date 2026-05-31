import { Component } from '@angular/core';

@Component({
  selector: 'app-course-cardcomponent',
  imports: [],
  templateUrl: './course-cardcomponent.html',
  styleUrl: './course-cardcomponent.less',
})
export class CourseCardcomponent {
 course = {
    title: 'Angular Course',
    price: 499,
    image: 'assets/angular.png'
  };

}


