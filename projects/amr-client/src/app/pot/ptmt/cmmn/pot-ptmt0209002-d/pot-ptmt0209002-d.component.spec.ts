import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotPtmt0209002DComponent } from './pot-ptmt0209002-d.component';

describe('PotPtmt0209002DComponent', () => {
  let component: PotPtmt0209002DComponent;
  let fixture: ComponentFixture<PotPtmt0209002DComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PotPtmt0209002DComponent]
    });
    fixture = TestBed.createComponent(PotPtmt0209002DComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
