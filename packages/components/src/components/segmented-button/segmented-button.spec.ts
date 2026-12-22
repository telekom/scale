import { describe, it, expect } from 'vitest';
import { render } from '@stencil/vitest';
import './segmented-button';

describe('SegmentedButton', () => {
  it('should match standard snapshot', async () => {
    const page = await render<any>(`
        <scale-segmented-button>
            <scale-segment>Label</scale-segment>
            <scale-segment>Label</scale-segment>
            <scale-segment>Label</scale-segment>
            <scale-segment>Label</scale-segment>
        </scale-segmented-button>`);
    expect(page.root).toMatchSnapshot();
  });
  it('should include right properties', async () => {
    const page = await render<any>(`
        <scale-segmented-button>
            <scale-segment>Label</scale-segment>
        </scale-segmented-button>`);
    page.root.invalid = true;
    page.root.fullWidth = true;
    page.root.helperText = 'helpertext';
    page.root.disabled = true;
    page.root.multiSelect = true;
    page.root.size = 'medium';
    await page.waitForChanges();
    expect(page.instance.invalid).toBe(true);
    expect(page.instance.fullWidth).toBe(true);
    expect(page.instance.helperText).toBe('helpertext');
    expect(page.instance.disabled).toBe(true);
    expect(page.instance.multiSelect).toBe(true);
    expect(page.instance.size).toBe('medium');
  });
  it('should match selected button snapshot', async () => {
    const page = await render<any>(`
        <scale-segmented-button>
            <scale-segment selected>Label</scale-segment>
            <scale-segment>Label</scale-segment>
        </scale-segmented-button>`);
    expect(page.root).toMatchSnapshot();
  });
});
