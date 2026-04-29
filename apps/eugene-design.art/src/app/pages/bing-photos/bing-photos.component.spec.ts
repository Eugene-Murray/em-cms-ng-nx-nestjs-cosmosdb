import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BingPhotosComponent } from './bing-photos.component';

describe('BingPhotosComponent', () => {
  let component: BingPhotosComponent;
  let fixture: ComponentFixture<BingPhotosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BingPhotosComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BingPhotosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
