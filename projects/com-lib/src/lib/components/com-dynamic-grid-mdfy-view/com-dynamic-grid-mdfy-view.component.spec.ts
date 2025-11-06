import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComDynamicGridMdfyViewComponent } from './com-dynamic-grid-mdfy-view.component';

describe('ComDynamicGridMdfyViewComponent', () => {
  let component: ComDynamicGridMdfyViewComponent;
  let fixture: ComponentFixture<ComDynamicGridMdfyViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ComDynamicGridMdfyViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComDynamicGridMdfyViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
