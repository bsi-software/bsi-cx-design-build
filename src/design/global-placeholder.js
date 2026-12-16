import AbstractBuilder from "../abstract-builder";
/**
 * @import Design from './design.js'
 * @import GlobalPlaceholderFactory from './global-placeholder-factory.js'
 * @example
 * .withGlobalPlaceholders(
 *   cx.globalPlaceholder.Image('fw_logo'),
 *   cx.globalPlaceholder.Text('fw_footer_copyright_year'),
 *   cx.globalPlaceholder.Html('fw_footer_formatted_text'))
 * @see {@link GlobalPlaceholderFactory} to create global placeholders
 * @see {@link Design#withGlobalPlaceholders} to register them in the design
 */
export default class GlobalPlaceholder extends AbstractBuilder {
  /**
   * @type {string|undefined}
   * @private
   */
  _id = undefined;

  /**
   * @type {string|undefined}
   * @private
   */
  _type = undefined;

  /**
   * @param {string} [id] - The unique ID of the placeholder.
   * @param {string} [type] - The placeholder type: <code>image</code>, <code>text</code> or <code>html</code>.
   */
  constructor(id, type) {
    super();
    this._id = id;
    this._type = type;
  }

  /**
   * @returns {string|undefined}
   */
  get id() {
    return this._id;
  }

  /**
   * @returns {string|undefined}
   */
  get type() {
    return this._type;
  }

  /**
   * The unique ID of the placeholder.
   *
   * @example
   * .withId('fw_logo')
   * @param {string} id - The placeholder ID.
   * @returns {GlobalPlaceholder}
   */
  withId(id) {
    this._id = id;
    return this;
  }

  /**
   * The type of the placeholder.
   *
   * @example
   * .withType('image')
   * @param {string} type - The placeholder type: <code>image</code>, <code>text</code> or <code>html</code>.
   * @returns {GlobalPlaceholder}
   */
  withType(type) {
    this._type = type;
    return this;
  }

  _buildInternal() {
    return { id: this._id, type: this._type };
  }

  /**
   * Clone the configuration.
   * @param {boolean} [shallow=true] - Create a shallow clone.
   * @returns {GlobalPlaceholder}
   */
  clone(shallow) {
    return this._clone(new GlobalPlaceholder(), shallow);
  }
}
