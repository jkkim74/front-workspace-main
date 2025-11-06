import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmButtonServiceComponent } from './cmm-button-service.component';

describe('CmmButtonServiceComponent', () => {
  let component: CmmButtonServiceComponent;
  let fixture: ComponentFixture<CmmButtonServiceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [CmmButtonServiceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmButtonServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
