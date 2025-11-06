import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmButtonComponent } from './cmm-button.component';

describe('CmmButtonComponent', () => {
  let component: CmmButtonComponent;
  let fixture: ComponentFixture<CmmButtonComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmButtonComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
