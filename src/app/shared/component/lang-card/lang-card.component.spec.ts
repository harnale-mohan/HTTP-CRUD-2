import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LangCardComponent } from './lang-card.component';

describe('LangCardComponent', () => {
  let component: LangCardComponent;
  let fixture: ComponentFixture<LangCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LangCardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LangCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
