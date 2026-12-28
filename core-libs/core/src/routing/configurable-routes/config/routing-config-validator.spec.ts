import { RoutingConfig } from './routing-config';
import { routingConfigValidator } from './routing-config-validator';

describe('routingConfigValidator', () => {
  it('should not warn about valid paths', () => {
    const config: RoutingConfig = {
      routing: {
        routes: {
          home: { paths: [''] },
          product: { paths: ['p/:productCode', 'product/:name/:productCode'] },
          disabledRoute: { paths: null as any },
        },
      },
    };
    expect(routingConfigValidator(config)).toBeFalsy();
  });

  it('should not warn when routes are not configured', () => {
    expect(routingConfigValidator({})).toBeFalsy();
  });

  it('should warn about path starting with a slash', () => {
    const config: RoutingConfig = {
      routing: { routes: { product: { paths: ['/p/:productCode'] } } },
    };
    expect(routingConfigValidator(config)).toBe(
      'Path "/p/:productCode" of route "product" should not start with a slash.'
    );
  });

  it('should warn about path containing consecutive slashes', () => {
    const config: RoutingConfig = {
      routing: { routes: { product: { paths: ['p//:productCode'] } } },
    };
    expect(routingConfigValidator(config)).toBe(
      'Path "p//:productCode" of route "product" should not contain consecutive slashes.'
    );
  });

  it('should report all invalid paths', () => {
    const config: RoutingConfig = {
      routing: {
        routes: {
          product: { paths: ['p/:productCode', '//p'] },
          cart: { paths: ['/cart'] },
        },
      },
    };
    expect(routingConfigValidator(config)).toBe(
      [
        'Path "//p" of route "product" should not start with a slash.',
        'Path "//p" of route "product" should not contain consecutive slashes.',
        'Path "/cart" of route "cart" should not start with a slash.',
      ].join('\n')
    );
  });
});
