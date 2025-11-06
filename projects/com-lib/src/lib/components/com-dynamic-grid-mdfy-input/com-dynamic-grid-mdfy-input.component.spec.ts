import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComDynamicGridMdfyInputComponent } from './com-dynamic-grid-mdfy-input.component';

describe('ComDynamicGridMdfyInputComponent', () => {
  let component: ComDynamicGridMdfyInputComponent;
  let fixture: ComponentFixture<ComDynamicGridMdfyInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ComDynamicGridMdfyInputComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComDynamicGridMdfyInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
