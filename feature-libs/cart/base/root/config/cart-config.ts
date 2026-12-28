/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { Injectable } from '@angular/core';
import { Config } from '@spartacus/core';
// Imported for side effects (module augmentation)
import '@spartacus/storefront';

@Injectable({
  providedIn: 'root',
  useExisting: Config,
})
export abstract class CartConfig {
  cart?: {
    selectiveCart?: {
      enabled?: boolean;
    };
    validation?: {
      enabled?: boolean;
    };
    showRealTimeStockInPDP?: {
      enabled?: boolean;
    };
    promotions?: {
      /**
       * When enabled, only the first potential order promotion is shown
       * if the backend returns multiple. Priority settings from the
       * backoffice are not supported.
       */
      showOnlyFirstPotentialPromotion?: boolean;
    };
  };
}

declare module '@spartacus/core' {
  interface Config extends CartConfig {}
}
