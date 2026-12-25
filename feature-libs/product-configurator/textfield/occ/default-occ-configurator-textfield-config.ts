/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { OccConfig } from '@spartacus/core';

export const defaultOccConfiguratorTextfieldConfig: OccConfig = {
  backend: {
    occ: {
      endpoints: {
        createTextfieldConfiguration:
          'products/${productCode}/configurator/textfield',

        addTextfieldConfigurationToCart:
          'users/${userId}/carts/${cartId}/entries/configurator/textfield',

        readTextfieldConfigurationForCartEntry:
          'users/${userId}/carts/${cartId}/entries/${cartEntryNumber}/configurator/textfield',
        readTextfieldConfigurationForOrderEntry:
          'users/${userId}/orders/${orderId}/entries/${orderEntryNumber}/configurator/textfield',
        readTextfieldConfigurationForQuoteEntry:
          'users/${userId}/quotes/${quoteId}/entries/${quoteEntryNumber}/configurator/textfield',
        updateTextfieldConfigurationForCartEntry:
          'users/${userId}/carts/${cartId}/entries/${cartEntryNumber}/configurator/textfield',
      },
    },
  },
};
