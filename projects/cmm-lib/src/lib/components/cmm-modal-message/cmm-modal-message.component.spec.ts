import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmModalMessageComponent } from './cmm-modal-message.component';

describe('CmmModalMessageComponent', () => {
  let component: CmmModalMessageComponent;
  let fixture: ComponentFixture<CmmModalMessageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmModalMessageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmModalMessageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
