import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Burgermenu } from './burgermenu';

describe('Burgermenu', () => {
  let component: Burgermenu;
  let fixture: ComponentFixture<Burgermenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Burgermenu],
    }).compileComponents();

    fixture = TestBed.createComponent(Burgermenu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
