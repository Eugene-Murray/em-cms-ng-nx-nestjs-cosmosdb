import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScssBaseFrameworkComponent } from './scss-base-framework.component';

describe('ScssBaseFrameworkComponent', () => {
  let component: ScssBaseFrameworkComponent;
  let fixture: ComponentFixture<ScssBaseFrameworkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScssBaseFrameworkComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ScssBaseFrameworkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
