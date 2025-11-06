import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComDynamicGridInputComponent } from './com-dynamic-grid-input.component';

describe('ComDynamicGridInputComponent', () => {
  let component: ComDynamicGridInputComponent;
  let fixture: ComponentFixture<ComDynamicGridInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ComDynamicGridInputComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComDynamicGridInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
