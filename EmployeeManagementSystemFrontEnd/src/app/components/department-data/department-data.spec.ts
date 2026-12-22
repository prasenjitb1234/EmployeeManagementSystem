import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DepartmentData } from './department-data';

describe('DepartmentData', () => {
  let component: DepartmentData;
  let fixture: ComponentFixture<DepartmentData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepartmentData],
    }).compileComponents();

    fixture = TestBed.createComponent(DepartmentData);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
