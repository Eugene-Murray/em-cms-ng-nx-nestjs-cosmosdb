import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DigitialArtComponent } from './digitial-art.component';

describe('DigitialArtComponent', () => {
  let component: DigitialArtComponent;
  let fixture: ComponentFixture<DigitialArtComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DigitialArtComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DigitialArtComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
