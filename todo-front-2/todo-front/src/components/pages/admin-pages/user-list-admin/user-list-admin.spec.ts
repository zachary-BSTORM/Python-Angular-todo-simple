import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserListAdmin } from './user-list-admin';

describe('UserListAdmin', () => {
  let component: UserListAdmin;
  let fixture: ComponentFixture<UserListAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserListAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserListAdmin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
