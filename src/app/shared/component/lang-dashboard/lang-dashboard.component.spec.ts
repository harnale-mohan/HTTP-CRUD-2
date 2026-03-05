import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LangDashboardComponent } from './lang-dashboard.component';

describe('LangDashboardComponent', () => {
  let component: LangDashboardComponent;
  let fixture: ComponentFixture<LangDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LangDashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LangDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
