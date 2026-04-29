import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManageTSWatchComponent } from './manage-ts-watch.component';

describe('ManageTSWatchComponent', () => {
  let component: ManageTSWatchComponent;
  let fixture: ComponentFixture<ManageTSWatchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageTSWatchComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageTSWatchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
