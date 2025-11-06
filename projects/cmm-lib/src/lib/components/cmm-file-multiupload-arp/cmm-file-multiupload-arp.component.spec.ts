import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmFileMultiUploadArpComponent } from './cmm-file-multiupload-arp.component';

describe('CmmFileMultiUploadArpComponent', () => {
  let component: CmmFileMultiUploadArpComponent;
  let fixture: ComponentFixture<CmmFileMultiUploadArpComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmFileMultiUploadArpComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmFileMultiUploadArpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
