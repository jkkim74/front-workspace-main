import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComDynamicViewComponent } from './com-dynamic-view.component';

describe('ComDynamicViewComponent', () => {
  let component: ComDynamicViewComponent;
  let fixture: ComponentFixture<ComDynamicViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ComDynamicViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComDynamicViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
