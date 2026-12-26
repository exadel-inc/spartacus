/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { inject, Injectable, isDevMode } from '@angular/core';
import { select, Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { filter, take, tap } from 'rxjs/operators';
import { LoggerService } from '../../logger';
import { Language } from '../../model/misc.model';
import { isNotNullable } from '../../util/type-guards';
import { getContextParameterValues } from '../config/context-config-utils';
import { SiteContextConfig } from '../config/site-context-config';
import { LANGUAGE_CONTEXT_ID } from '../providers/context-ids';
import { SiteContextActions } from '../store/actions/index';
import { SiteContextSelectors } from '../store/selectors/index';
import { StateWithSiteContext } from '../store/state';
import { SiteContext } from './site-context.interface';

/**
 * Facade that provides easy access to language state, actions and selectors.
 */
@Injectable()
export class LanguageService implements SiteContext<Language> {
  protected logger = inject(LoggerService);

  constructor(
    protected store: Store<StateWithSiteContext>,
    protected config: SiteContextConfig
  ) {}

  /**
   * Represents all the languages supported by the current store.
   */
  getAll(): Observable<Language[]> {
    return this.store.pipe(
      select(SiteContextSelectors.getAllLanguages),
      tap((languages) => {
        if (!languages) {
          this.store.dispatch(new SiteContextActions.LoadLanguages());
        }
      }),
      filter(isNotNullable),
      tap((languages) => {
        if (isDevMode()) {
          this.warnAboutMissingConfig(languages.map(({ isocode }) => isocode));
        }
      })
    );
  }

  /**
   * Represents the isocode of the active language.
   */
  getActive(): Observable<string> {
    return this.store.pipe(
      select(SiteContextSelectors.getActiveLanguage),
      filter(isNotNullable)
    );
  }

  /**
   * Sets the active language.
   */
  setActive(isocode: string): void {
    this.store
      .pipe(select(SiteContextSelectors.getActiveLanguage), take(1))
      .subscribe((activeLanguage) => {
        if (activeLanguage !== isocode && this.isValid(isocode)) {
          this.store.dispatch(
            new SiteContextActions.SetActiveLanguage(isocode)
          );
        }
      });
  }

  /**
   * Tells whether the value of the active language has been already initialized
   */
  isInitialized(): boolean {
    let valueInitialized = false;
    this.getActive()
      .subscribe(() => (valueInitialized = true))
      .unsubscribe();

    return valueInitialized;
  }

  /**
   * Tells whether the given iso code is allowed.
   *
   * The list of allowed iso codes can be configured in the `context` config of Spartacus.
   */
  protected isValid(value: string): boolean {
    return (
      !!value &&
      getContextParameterValues(this.config, LANGUAGE_CONTEXT_ID).includes(
        value
      )
    );
  }

  /**
   * Warns (in dev mode) about languages available in the backend that are missing
   * in the `context.language` config of Spartacus.
   * Such a misconfiguration may cause unexpected behavior of the site URL.
   */
  protected warnAboutMissingConfig(isocodes: (string | undefined)[]): void {
    const configured = getContextParameterValues(
      this.config,
      LANGUAGE_CONTEXT_ID
    );
    const missing = isocodes.filter(
      (isocode) => isocode && !configured.includes(isocode)
    );
    if (missing.length) {
      this.logger.warn(
        `The following languages are available, but missing in the \`context.language\` config: ${missing.join(
          ', '
        )}. Please add them to the config to avoid unexpected behavior of the site URL.`
      );
    }
  }
}
