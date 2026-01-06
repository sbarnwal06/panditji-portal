import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SatyanarayanaComponent } from './satyanarayana.component';

describe('SatyanarayanaComponent', () => {
  let component: SatyanarayanaComponent;
  let fixture: ComponentFixture<SatyanarayanaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SatyanarayanaComponent]
    });
    fixture = TestBed.createComponent(SatyanarayanaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
