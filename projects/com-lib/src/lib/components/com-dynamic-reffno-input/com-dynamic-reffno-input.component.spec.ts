import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComDynamicReffNoInputComponent } from './com-dynamic-reffno-input.component';

describe('ComDynamicReffNoInputComponent', () => {
  let component: ComDynamicReffNoInputComponent;
  let fixture: ComponentFixture<ComDynamicReffNoInputComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ComDynamicReffNoInputComponent]
    });
    fixture = TestBed.createComponent(ComDynamicReffNoInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
