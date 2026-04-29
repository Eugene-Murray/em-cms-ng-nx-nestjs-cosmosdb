import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BingVideosComponent } from './bing-videos.component';

describe('BingVideosComponent', () => {
  let component: BingVideosComponent;
  let fixture: ComponentFixture<BingVideosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BingVideosComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BingVideosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
