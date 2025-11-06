import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmAutocompleteComponent } from './cmm-autocomplete.component';

describe('CmmAutocompleteComponent', () => {
  let component: CmmAutocompleteComponent;
  let fixture: ComponentFixture<CmmAutocompleteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CmmAutocompleteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmAutocompleteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
