import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardActionCard } from './dashboard-action-card';

describe('DashboardActionCard', () => {
  let component: DashboardActionCard;
  let fixture: ComponentFixture<DashboardActionCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardActionCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardActionCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
