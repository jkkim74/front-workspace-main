import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComDynamicMdfyViewComponent } from './com-dynamic-mdfy-view.component';

describe('ComDynamicMdfyViewComponent', () => {
  let component: ComDynamicMdfyViewComponent;
  let fixture: ComponentFixture<ComDynamicMdfyViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ComDynamicMdfyViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComDynamicMdfyViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
