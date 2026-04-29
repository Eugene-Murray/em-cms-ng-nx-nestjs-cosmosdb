import { ComponentFixture, TestBed } from '@angular/core/testing';

import { P51Component } from './canvas-sketch1.component';

describe('P51Component', () => {
  let component: P51Component;
  let fixture: ComponentFixture<P51Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [P51Component],
    }).compileComponents();

    fixture = TestBed.createComponent(P51Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
