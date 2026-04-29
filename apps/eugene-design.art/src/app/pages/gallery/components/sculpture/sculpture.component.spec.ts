import { HttpClientModule } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContentService } from '../../../shared/services/content.service';

import { SculptureComponent } from './sculpture.component';

describe('SculptureComponent', () => {
  let component: SculptureComponent;
  let fixture: ComponentFixture<SculptureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports : [HttpClientModule],
      providers: [ContentService],
      declarations: [SculptureComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SculptureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
