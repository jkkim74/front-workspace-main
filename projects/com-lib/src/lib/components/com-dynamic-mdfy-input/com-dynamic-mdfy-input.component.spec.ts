import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComDynamicMdfyInputComponent } from './com-dynamic-mdfy-input.component';

describe('ComDynamicMdfyInputComponent', () => {
  let component: ComDynamicMdfyInputComponent;
  let fixture: ComponentFixture<ComDynamicMdfyInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ComDynamicMdfyInputComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComDynamicMdfyInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
