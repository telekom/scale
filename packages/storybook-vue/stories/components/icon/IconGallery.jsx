/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import React, { useState } from 'react';
import { Source } from '@storybook/blocks';
import index from '@telekom/scale-components/dist/scale-components/components/icons/scale-icons.json';

// Storybook 6 showed every icon in its own <Canvas> with a "Show code" button.
// Storybook 8 <Canvas> only renders stories, so this block draws the same
// preview box with the icon markup and its (collapsed) source.

const box = {
  position: 'relative',
  margin: '25px 0 40px',
  borderRadius: 4,
  background: 'var(--telekom-color-background-surface, #fff)',
  boxShadow: 'rgba(0, 0, 0, 0.10) 0 1px 3px 0',
  border: '1px solid hsla(203, 50%, 30%, 0.15)',
};

const showCode = {
  position: 'absolute',
  right: 0,
  bottom: 0,
  border: 0,
  borderTop: '1px solid hsla(203, 50%, 30%, 0.15)',
  borderLeft: '1px solid hsla(203, 50%, 30%, 0.15)',
  borderRadius: '4px 0 0 0',
  padding: '4px 10px',
  background: 'var(--telekom-color-background-surface, #fff)',
  color: 'inherit',
  font: 'inherit',
  fontSize: 12,
  fontWeight: 700,
  cursor: 'pointer',
};

const IconPreview = ({ markup }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={box}>
      <div style={{ padding: '30px 20px' }}>
        <span dangerouslySetInnerHTML={{ __html: markup }}></span>
      </div>
      {open && (
        <div style={{ paddingBottom: 24 }}>
          <Source code={markup} language="html" dark format={false} />
        </div>
      )}
      <button type="button" style={showCode} onClick={() => setOpen(!open)}>
        {open ? 'Hide code' : 'Show code'}
      </button>
    </div>
  );
};

/** All icons, grouped by category: <IconGallery /> or <IconGallery selected /> */
export const IconGallery = ({ selected = false }) => (
  <div style={{ marginTop: 16 }}>
    {index.map((category) => (
      <div key={category.category}>
        <h4>{category.label}</h4>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: 16,
            marginTop: 32,
          }}
        >
          {category.items.map((item) => {
            const markup = `<scale-icon-${category.category}-${item} accessibility-title="${item}"${
              selected ? ' selected' : ''
            }/>`;
            return (
              <div key={item}>
                <span>
                  <span style={{ color: '#7C7C7C' }}>{category.category}-</span>
                  {item}
                </span>
                <IconPreview markup={markup} />
              </div>
            );
          })}
        </div>
      </div>
    ))}
  </div>
);
