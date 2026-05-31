import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseCardcomponent } from './course-cardcomponent';

describe('CourseCardcomponent', () => {
  let component: CourseCardcomponent;
  let fixture: ComponentFixture<CourseCardcomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseCardcomponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CourseCardcomponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
