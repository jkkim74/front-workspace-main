import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComDynamicInputComponent } from './com-dynamic-input.component';

describe('ComDynamicInputComponent', () => {
  let component: ComDynamicInputComponent;
  let fixture: ComponentFixture<ComDynamicInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ComDynamicInputComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComDynamicInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
