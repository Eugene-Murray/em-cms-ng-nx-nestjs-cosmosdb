import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CanvasSketch6Component } from './canvas-sketch6.component';

describe('CanvasSketch6Component', () => {
  let component: CanvasSketch6Component;
  let fixture: ComponentFixture<CanvasSketch6Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CanvasSketch6Component],
    }).compileComponents();

    fixture = TestBed.createComponent(CanvasSketch6Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
