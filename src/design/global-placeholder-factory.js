import GlobalPlaceholder from "./global-placeholder";

/**
 * @import Design from './design.js'
 * @example
 * .withGlobalPlaceholders(
 *   cx.globalPlaceholder.Image('fw_logo'),
 *   cx.globalPlaceholder.Text('fw_footer_copyright_year'),
 *   cx.globalPlaceholder.Html('fw_footer_formatted_text'))
 * @see {@link Design#withRawGlobalPlaceholders} to set raw values
 */
export default class GlobalPlaceholderFactory {
  /**
   * Create a global placeholder of type <code>image</code>.
   *
   * @example
   * cx.globalPlaceholder.Image('fw_logo')
   * // => { "id": "fw_logo", "type": "image" }
   * @param {string} id - The unique ID of the placeholder.
   * @returns {GlobalPlaceholder}
   */
  Image(id) {
    return new GlobalPlaceholder(id, "image");
  }

  /**
   * @example
   * cx.globalPlaceholder.Text('fw_footer_copyright_year')
   * // => { "id": "fw_footer_copyright_year", "type": "text" }
   * @param {string} id - The unique ID of the placeholder.
   * @returns {GlobalPlaceholder}
   */
  Text(id) {
    return new GlobalPlaceholder(id, "text");
  }

  /**
   *
   * @example
   * cx.globalPlaceholder.Html('fw_footer_formatted_text')
   * // => { "id": "fw_footer_formatted_text", "type": "html" }
   * @param {string} id - The unique ID of the placeholder.
   * @returns {GlobalPlaceholder}
   */
  Html(id) {
    return new GlobalPlaceholder(id, "html");
  }
}
