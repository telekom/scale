import { describe, it, expect } from 'vitest';
import { render } from '@stencil/vitest';
import './segment';

describe('Segment', () => {
  it('should match standard snapshot', async () => {
    const page = await render<any>(`
        <scale-segment>Label</scale-segment>`);
    expect(page.root).toMatchSnapshot();
  });
  it('should include right properties', async () => {
    const page = await render<any>(`
            <scale-segment>Label</scale-segment>`);
    page.root.disabled = true;
    ((page.root.size = 'medium'), (page.root.selected = true));
    page.root.hasIcon = true;
    page.root.ariaLangSelected = 'ariaLangSelected';
    page.root.ariaLangDeselected = 'ariaLangDeselected';
    page.root.ariaDescriptionTranslation = 'ariaDescriptionTranslation';
    await page.waitForChanges();
    expect(page.instance.disabled).toBe(true);
    expect(page.instance.size).toBe('medium');
    expect(page.instance.selected).toBe(true);
    expect(page.instance.hasIcon).toBe(true);
    expect(page.instance.ariaLangSelected).toBe('ariaLangSelected');
    expect(page.instance.ariaLangDeselected).toBe('ariaLangDeselected');
    expect(page.instance.ariaDescriptionTranslation).toBe(
      'ariaDescriptionTranslation'
    );
  });
  it('should include iconOnly', async () => {
    const page = await render<any>(`
            <scale-segment>Label</scale-segment>`);
    page.root.iconOnly = true;
    await page.waitForChanges();
    expect(page.instance.iconOnly).toBe(true);
  });
  it('should include textOnly', async () => {
    const page = await render<any>(`
            <scale-segment>Label</scale-segment>`);
    page.root.textOnly = true;
    await page.waitForChanges();
    expect(page.instance.textOnly).toBe(true);
  });
});
