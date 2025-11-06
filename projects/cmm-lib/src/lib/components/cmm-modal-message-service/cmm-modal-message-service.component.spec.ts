import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmModalMessageServiceComponent } from './cmm-modal-message-service.component';

describe('CmmModalMessageServiceComponent', () => {
  let component: CmmModalMessageServiceComponent;
  let fixture: ComponentFixture<CmmModalMessageServiceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [CmmModalMessageServiceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmModalMessageServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
