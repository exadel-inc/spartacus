/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { inject, NgModule } from '@angular/core';
import { SmartEditLauncherService } from '@spartacus/smartedit/root';
import { smartEditDecorators } from './decorators/index';
import { SmartEditService } from './services/smart-edit.service';

@NgModule({
  providers: [...smartEditDecorators],
})
export class SmartEditCoreModule {
  protected readonly smartEditLauncherService = inject(
    SmartEditLauncherService
  );

  constructor(private smartEditService: SmartEditService) {
    if (this.smartEditLauncherService.isLaunchedInSmartEdit()) {
      this.smartEditService.processCmsPage();
    }
  }
}
