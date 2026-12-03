goog.module("example.App");

const GoogUiComponent = goog.require("goog.ui.Component");
const dom = goog.require("goog.dom");

/**
 * Example app component.
 */
class ExampleApp extends GoogUiComponent {
    /**
     * @param {?dom.DomHelper=} opt_domHelper
     */
    constructor(opt_domHelper) {
        super(opt_domHelper);
        console.log('Hello');
    }

    /** @override */
    createDom() {
        this.setElementInternal(
            dom.createDom(
                dom.TagName.DIV,
                dom.createTextNode("hello, world!"),
            ),
        );
    }

    /** @override */
    enterDocument() {
        super.enterDocument();
    }
}
exports = ExampleApp;
