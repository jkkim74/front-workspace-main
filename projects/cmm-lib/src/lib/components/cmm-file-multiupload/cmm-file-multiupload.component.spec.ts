import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmFileMultiUploadComponent } from './cmm-file-multiupload.component';

describe('CmmFileMultiUploadComponent', () => {
  let component: CmmFileMultiUploadComponent;
  let fixture: ComponentFixture<CmmFileMultiUploadComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmFileMultiUploadComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmFileMultiUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
