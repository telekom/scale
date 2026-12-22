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

import React from 'react';
import { Markdown } from '@storybook/blocks';
import scaleApi from 'virtual:scale-api';
import { useLocale } from './globals.jsx';

const LABELS = {
  en: {
    api: 'API',
    props: 'Properties',
    events: 'Events',
    methods: 'Methods',
    slots: 'Slots',
    parts: 'Shadow Parts',
    styles: 'CSS Custom Properties',
    property: 'Property',
    attribute: 'Attribute',
    description: 'Description',
    type: 'Type',
    default: 'Default',
    event: 'Event',
    detail: 'Detail',
    method: 'Method',
    signature: 'Signature',
    name: 'Name',
    deprecated: 'Deprecated',
    none: 'None.',
    missing: (tag) => `No API data found for <${tag}>.`,
    note: 'Generated from the component source (Stencil docs-json).',
  },
  de: {
    api: 'API',
    props: 'Eigenschaften',
    events: 'Events',
    methods: 'Methoden',
    slots: 'Slots',
    parts: 'Shadow Parts',
    styles: 'CSS Custom Properties',
    property: 'Eigenschaft',
    attribute: 'Attribut',
    description: 'Beschreibung',
    type: 'Typ',
    default: 'Standardwert',
    event: 'Event',
    detail: 'Detail',
    method: 'Methode',
    signature: 'Signatur',
    name: 'Name',
    deprecated: 'Veraltet',
    none: 'Keine.',
    missing: (tag) => `Keine API-Daten für <${tag}> gefunden.`,
    note: 'Aus dem Quellcode der Komponente erzeugt (Stencil docs-json).',
  },
};

const Code = ({ children }) =>
  children === undefined || children === '' ? (
    <span>—</span>
  ) : (
    <code>{children}</code>
  );

const Docs = ({ text, deprecated, labels }) => (
  <>
    {deprecated && (
      <p>
        <strong>{labels.deprecated}</strong>
        {typeof deprecated === 'string' ? `: ${deprecated}` : ''}
      </p>
    )}
    {text ? <Markdown>{text}</Markdown> : null}
  </>
);

const Table = ({ id, title, columns, rows }) => (
  <>
    <h3 id={id}>{title}</h3>
    <table className="scale-api-table">
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column}>{column}</th>
          ))}
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  </>
);

/** Renders one component's API: <ComponentApi tag="scale-button" /> */
const ComponentApiTables = ({ tag, labels }) => {
  const api = scaleApi[tag];
  if (!api) return <p>{labels.missing(tag)}</p>;
  return (
    <div className="scale-api">
      {api.props.length > 0 && (
        <Table
          id={`${tag}-props`}
          title={labels.props}
          columns={[
            labels.property,
            labels.attribute,
            labels.description,
            labels.type,
            labels.default,
          ]}
          rows={api.props.map((p) => (
            <tr key={p.name}>
              <td>
                <Code>{p.name}</Code>
                {p.required ? ' *' : ''}
              </td>
              <td>
                <Code>{p.attr}</Code>
              </td>
              <td>
                <Docs text={p.docs} deprecated={p.deprecated} labels={labels} />
              </td>
              <td>
                <Code>{p.type}</Code>
              </td>
              <td>
                <Code>{p.default}</Code>
              </td>
            </tr>
          ))}
        />
      )}
      {api.events.length > 0 && (
        <Table
          id={`${tag}-events`}
          title={labels.events}
          columns={[labels.event, labels.description, labels.detail]}
          rows={api.events.map((e) => (
            <tr key={e.event}>
              <td>
                <Code>{e.event}</Code>
              </td>
              <td>
                <Docs text={e.docs} deprecated={e.deprecated} labels={labels} />
              </td>
              <td>
                <Code>{`CustomEvent<${e.detail}>`}</Code>
              </td>
            </tr>
          ))}
        />
      )}
      {api.methods.length > 0 && (
        <Table
          id={`${tag}-methods`}
          title={labels.methods}
          columns={[labels.method, labels.description, labels.signature]}
          rows={api.methods.map((m) => (
            <tr key={m.name}>
              <td>
                <Code>{`${m.name}()`}</Code>
              </td>
              <td>
                <Docs text={m.docs} deprecated={m.deprecated} labels={labels} />
              </td>
              <td>
                <Code>{m.signature}</Code>
              </td>
            </tr>
          ))}
        />
      )}
      {api.slots.length > 0 && (
        <Table
          id={`${tag}-slots`}
          title={labels.slots}
          columns={[labels.name, labels.description]}
          rows={api.slots.map((s) => (
            <tr key={s.name}>
              <td>
                <Code>{s.name}</Code>
              </td>
              <td>
                <Docs text={s.docs} labels={labels} />
              </td>
            </tr>
          ))}
        />
      )}
      {api.parts.length > 0 && (
        <Table
          id={`${tag}-parts`}
          title={labels.parts}
          columns={[labels.name, labels.description]}
          rows={api.parts.map((s) => (
            <tr key={s.name}>
              <td>
                <Code>{s.name}</Code>
              </td>
              <td>
                <Docs text={s.docs} labels={labels} />
              </td>
            </tr>
          ))}
        />
      )}
      {api.styles.length > 0 && (
        <Table
          id={`${tag}-styles`}
          title={labels.styles}
          columns={[labels.name, labels.description]}
          rows={api.styles.map((s) => (
            <tr key={s.name}>
              <td>
                <Code>{s.name}</Code>
              </td>
              <td>
                <Docs text={s.docs} labels={labels} />
              </td>
            </tr>
          ))}
        />
      )}
    </div>
  );
};

/**
 * API reference of one or more components, from the Stencil docs-json.
 * <ComponentApi tags={['scale-tab-nav', 'scale-tab-header', 'scale-tab-panel']} />
 */
export const ComponentApi = ({ tag, tags }) => {
  const labels = LABELS[useLocale()];
  const list = tags || [tag];
  return (
    <section className="scale-docs-section" id="api">
      <h2>{labels.api}</h2>
      <p>
        <small>{labels.note}</small>
      </p>
      {list.map((t) =>
        list.length > 1 ? (
          <div key={t}>
            <h3>
              <code>{`<${t}>`}</code>
            </h3>
            <ComponentApiTables tag={t} labels={labels} />
          </div>
        ) : (
          <ComponentApiTables key={t} tag={t} labels={labels} />
        )
      )}
    </section>
  );
};

export const hasApi = (tag) => Boolean(scaleApi[tag]);
