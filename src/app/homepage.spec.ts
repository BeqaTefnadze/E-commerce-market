import { TestBed } from '@angular/core/testing';
import { Homepage } from './homepage';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Homepage],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(Homepage);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(Homepage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, E-commerce-market');
  });
});
