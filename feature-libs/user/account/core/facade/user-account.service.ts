/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { Injectable, inject } from '@angular/core';
import { ActionsSubject } from '@ngrx/store';
import {
  LoginEvent,
  LogoutEvent,
  Query,
  QueryService,
  UserActions,
  UserIdService,
} from '@spartacus/core';
import {
  User,
  UserAccountChangedEvent,
  UserAccountFacade,
} from '@spartacus/user/account/root';
import { Observable } from 'rxjs';
import { filter, switchMap } from 'rxjs/operators';
import { UserAccountConnector } from '../connectors/user-account.connector';

@Injectable()
export class UserAccountService implements UserAccountFacade {
  protected actionsSubject = inject(ActionsSubject);

  /**
   * Successful address changes can modify the user's default address,
   * so the user details need to be reloaded after them.
   */
  protected userAddressChanged$ = this.actionsSubject.pipe(
    filter((action) =>
      (
        [
          UserActions.ADD_USER_ADDRESS_SUCCESS,
          UserActions.UPDATE_USER_ADDRESS_SUCCESS,
          UserActions.DELETE_USER_ADDRESS_SUCCESS,
        ] as string[]
      ).includes(action.type)
    )
  );

  protected userQuery: Query<User> = this.query.create(
    () =>
      this.userIdService
        .takeUserId(true)
        .pipe(switchMap((userId) => this.userAccountConnector.get(userId))),
    {
      reloadOn: [UserAccountChangedEvent, this.userAddressChanged$],
      resetOn: [LoginEvent, LogoutEvent],
    }
  );

  constructor(
    protected userAccountConnector: UserAccountConnector,
    protected userIdService: UserIdService,
    protected query: QueryService
  ) {}

  /**
   * Returns the user according the userId
   * no use query for userId can change every time
   */
  getById(userId: string): Observable<User | undefined> {
    return this.userAccountConnector.get(userId);
  }

  /**
   * Returns the current user.
   */
  get(): Observable<User | undefined> {
    return this.userQuery.get();
  }
}
