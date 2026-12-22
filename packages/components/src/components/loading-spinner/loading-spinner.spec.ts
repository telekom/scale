import { describe, it, expect, beforeEach } from 'vitest';
import { render } from '@stencil/vitest';
import type { LoadingSpinner } from './loading-spinner';
import './loading-spinner';

describe('LoadingSpinner', () => {
  let element;
  beforeEach(async () => {
    element = document.createElement(
      'scale-loading-spinner'
    ) as unknown as LoadingSpinner;
  });

  it('should match snapshot', async () => {
    const page = await render<any>(
      `<scale-loading-spinner></scale-loading-spinner>`
    );
    expect(page.root).toMatchSnapshot();
  });

  it('should handle css classes', () => {
    element.alignment = 'vertical';
    expect(element.getCssClassMap()).toContain('spinner--alignment-vertical');
    element.variant = 'white';
    expect(element.getCssClassMap()).toContain('spinner--variant-white');
    element.size = 'large';
    expect(element.getCssClassMap()).toContain('spinner--size-large');
    element.text = 'Loading';
    expect(element.getCssClassMap()).toContain('spinner--text');
  });
});
