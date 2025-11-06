import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComCoDetlPopupComponent } from './com-co-detl-popup.component';

describe('ComCoDetlPopupComponent', () => {
  let component: ComCoDetlPopupComponent;
  let fixture: ComponentFixture<ComCoDetlPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComCoDetlPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComCoDetlPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
