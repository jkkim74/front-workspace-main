import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmSelectboxComponent } from './cmm-selectbox.component';

describe('CmmSelectboxComponent', () => {
  let component: CmmSelectboxComponent;
  let fixture: ComponentFixture<CmmSelectboxComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmSelectboxComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmSelectboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
