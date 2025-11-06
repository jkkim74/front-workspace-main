import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComDynamicGridViewComponent } from './com-dynamic-grid-view.component';

describe('ComDynamicGridViewComponent', () => {
  let component: ComDynamicGridViewComponent;
  let fixture: ComponentFixture<ComDynamicGridViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ComDynamicGridViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComDynamicGridViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
