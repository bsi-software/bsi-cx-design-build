const { cx, Icon, ContentElement } = require('@bsi-cx/design-build');

/**
 * @type {ContentElement}
 */
module.exports = cx.templateElement
  .withElementId('dynamic-value-list')
  .withIcon(Icon.DROPDOWN)
  .withLabel('Wertelisten Input')
  .withFile(require('./template.hbs'))
  .withTemplateParts(
    cx.templatePart.DynamicValueList('Werteliste', 'entityTypeAndInitialValue').withRawPrefill({
      "dataModelValue": {
        "type": "",
        "value": ""
      },
      "displayText": ""
    }),
    cx.templatePart.PlainText('Id', 'id').withTextPrefill('Hi Nino!'),
    cx.templatePart.PlainText('Name', 'name').withTextPrefill('Antonino del Fiume'),
  );
