/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import * as publicApi from '../../public_api';
import { DpPaymentCallbackComponent } from './cms-components/dp-payment-method/dp-payment-callback/dp-payment-callback.component';
import { DpPaymentMethodComponent } from './cms-components/dp-payment-method/dp-payment-method.component';
import { DpPaymentMethodModule } from './cms-components/dp-payment-method/dp-payment-method.module';

describe('digital-payments public API', () => {
  it('should expose the CMS components so they can be extended', () => {
    expect(publicApi.DpPaymentMethodComponent).toBe(DpPaymentMethodComponent);
    expect(publicApi.DpPaymentCallbackComponent).toBe(
      DpPaymentCallbackComponent
    );
    expect(publicApi.DpPaymentMethodModule).toBe(DpPaymentMethodModule);
  });
});
