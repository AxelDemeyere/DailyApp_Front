import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Gages } from './gages';

describe('Gages', () => {
  let component: Gages;
  let fixture: ComponentFixture<Gages>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Gages]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Gages);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
