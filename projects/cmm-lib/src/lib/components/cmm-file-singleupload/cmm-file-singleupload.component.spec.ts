import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmFileSingleUploadComponent } from './cmm-file-singleupload.component';

describe('CmmFileSingleUploadComponent', () => {
  let component: CmmFileSingleUploadComponent;
  let fixture: ComponentFixture<CmmFileSingleUploadComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmFileSingleUploadComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmFileSingleUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
