/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { OccEndpointsService } from '@spartacus/core';
import { Observable } from 'rxjs';
import { SmartEditLauncherService } from '../services/smart-edit-launcher.service';

const BASE_SITES_FIELDS = 'fields=baseSites(';
const PREVIEW_FIELDS =
  'defaultPreviewCatalogId,defaultPreviewCategoryCode,defaultPreviewProductCode';

/**
 * Adds the SmartEdit preview fields to the base sites request,
 * only when Spartacus is launched inside SmartEdit.
 */
@Injectable({ providedIn: 'root' })
export class BaseSitesPreviewInterceptor implements HttpInterceptor {
  protected occEndpoints = inject(OccEndpointsService);
  protected smartEditLauncherService = inject(SmartEditLauncherService);

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    if (
      request.url.includes(
        this.occEndpoints.getRawEndpointValue('baseSites')
      ) &&
      request.url.includes(BASE_SITES_FIELDS) &&
      this.smartEditLauncherService.isLaunchedInSmartEdit()
    ) {
      request = request.clone({
        url: request.url.replace(
          BASE_SITES_FIELDS,
          `${BASE_SITES_FIELDS}${PREVIEW_FIELDS},`
        ),
      });
    }
    return next.handle(request);
  }
}
