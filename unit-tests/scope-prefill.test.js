#!/usr/bin/env node

const assert = require('assert');

require('@babel/register')({
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }]
  ],
  extensions: ['.js'],
  ignore: [/node_modules/]
});

const TemplateElement = require('../src/content-element/template-element').default;
const TemplatePart = require('../src/content-element/template-part/template-part').default;
const ScopePrefill = require('../src/content-element/template-part/scope-prefill').default;

function run() {
  const results = [];
  // Use the same small table-driven convention as the other unit-test scripts.
  const testCase = (name, fn) => {
    try {
      fn();
      results.push({ name, status: 'PASS' });
      console.log(`✔ ${name}`);
    } catch (error) {
      results.push({ name, status: 'FAIL', error });
      console.log(`✘ ${name}`);
      console.error(error);
    }
  };

  testCase('loads template-part prefills into the named scope', () => {
    // The referenced element provides the default prefill under its template-part ID.
    const element = new TemplateElement().withTemplateParts(
      new TemplatePart('plain-text', 'Title', 'title-part')
        .withTextPrefill('Default title')
    );
    const context = {};

    new ScopePrefill('header', element).addPrefillTo(context);

    assert.deepStrictEqual(context, {
      header: {
        'title-part': { value: 'Default title' }
      }
    });
  });

  testCase('withOverrideValue replaces the loaded template-part value', () => {
    // The override is applied after the referenced element's prefills were loaded.
    const templatePart = new TemplatePart('plain-text', 'Title', 'title-part')
      .withTextPrefill('Default title');
    const element = new TemplateElement().withTemplateParts(templatePart);
    const context = {};

    new ScopePrefill('header', element)
      .withOverrideValue('title-part', 'Overridden title')
      .addPrefillTo(context);

    assert.deepStrictEqual(context.header['title-part'], {
      value: 'Overridden title'
    });
    // Copy-on-override keeps the referenced element's original prefill unchanged.
    assert.deepStrictEqual(templatePart.prefill, {
      value: 'Default title'
    });
  });

  testCase('withOverrideValue can replace a custom prefill attribute', () => {
    // The optional attribute argument supports fields beyond the default "value".
    const templatePart = new TemplatePart('link', 'Link', 'link-part')
      .withLinkPrefill('https://example.com', 'Example', 'Description');
    const element = new TemplateElement().withTemplateParts(templatePart);
    const context = {};

    new ScopePrefill('header', element)
      .withOverrideValue('link-part', 'https://example.org', 'url')
      .addPrefillTo(context);

    assert.deepStrictEqual(context.header['link-part'], {
      url: 'https://example.org',
      text: 'Example',
      description: 'Description',
      openInNewWindow: false
    });
  });

  testCase('combines nested scope names with an underscore', () => {
    // Outer scope "header" becomes the parent of inner scope "card".
    const innerElement = new TemplateElement().withTemplateParts(
      new TemplatePart('plain-text', 'Link text', 'link-text-part')
        .withTextPrefill('Read more')
    );
    const outerElement = new TemplateElement()
      .withTemplateParts(
        new TemplatePart('plain-text', 'Heading', 'heading-part')
          .withTextPrefill('News')
      )
      .withScopePrefills(
        new ScopePrefill('card', innerElement)
      );
    const context = {};

    new ScopePrefill('header', outerElement).addPrefillTo(context);

    assert.deepStrictEqual(context, {
      header: {
        'heading-part': { value: 'News' }
      },
      header_card: {
        'link-text-part': { value: 'Read more' }
      }
    });
  });

  testCase('throws when an override references an unknown template-part ID', () => {
    // Override targets must exist after the referenced element loaded its prefills.
    const element = new TemplateElement().withTemplateParts(
      new TemplatePart('plain-text', 'Title', 'title-part')
        .withTextPrefill('Default title')
    );
    const context = {};

    assert.throws(
      () => new ScopePrefill('header', element)
        .withOverrideValue('missing-part', 'Value')
        .addPrefillTo(context),
      TypeError
    );
  });

  const failed = results.filter(result => result.status === 'FAIL');
  console.log(`\nScope prefill tests: PASS=${results.length - failed.length}, FAIL=${failed.length}`);

  if (failed.length) {
    process.exitCode = 1;
  }
}

run();
