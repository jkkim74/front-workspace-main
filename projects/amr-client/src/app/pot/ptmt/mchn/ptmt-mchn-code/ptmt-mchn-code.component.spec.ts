import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PtmtMchnCodeComponent } from './ptmt-mchn-code.component';

describe('PtmtMchnCodeComponent', () => {
  let component: PtmtMchnCodeComponent;
  let fixture: ComponentFixture<PtmtMchnCodeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PtmtMchnCodeComponent]
    });
    fixture = TestBed.createComponent(PtmtMchnCodeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
