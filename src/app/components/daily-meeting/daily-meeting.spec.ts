import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DailyMeeting } from './daily-meeting';

describe('DailyMeeting', () => {
  let component: DailyMeeting;
  let fixture: ComponentFixture<DailyMeeting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DailyMeeting]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DailyMeeting);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
