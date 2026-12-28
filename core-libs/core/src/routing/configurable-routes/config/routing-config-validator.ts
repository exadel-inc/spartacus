/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { RoutingConfig } from './routing-config';

/**
 * Validates the configured paths of semantic routes:
 * - a path should not start with a slash
 * - a path should not contain consecutive slashes
 */
export function routingConfigValidator(config: RoutingConfig): string | void {
  const errors = Object.entries(config.routing?.routes ?? {}).flatMap(
    ([routeName, route]) =>
      (route?.paths ?? []).flatMap((path) => {
        const pathErrors: string[] = [];
        if (path.startsWith('/')) {
          pathErrors.push(
            `Path "${path}" of route "${routeName}" should not start with a slash.`
          );
        }
        if (path.includes('//')) {
          pathErrors.push(
            `Path "${path}" of route "${routeName}" should not contain consecutive slashes.`
          );
        }
        return pathErrors;
      })
  );
  if (errors.length) {
    return errors.join('\n');
  }
}
