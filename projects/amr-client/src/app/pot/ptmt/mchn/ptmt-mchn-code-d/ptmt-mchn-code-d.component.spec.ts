import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PtmtMchnCodeDComponent } from './ptmt-mchn-code-d.component';

describe('PtmtMchnCodeDComponent', () => {
  let component: PtmtMchnCodeDComponent;
  let fixture: ComponentFixture<PtmtMchnCodeDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PtmtMchnCodeDComponent]
    });
    fixture = TestBed.createComponent(PtmtMchnCodeDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
