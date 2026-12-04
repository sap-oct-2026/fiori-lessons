sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/Text"
], (Controller, Text) => {
    "use strict";


    /**
     * This is my really nice function that adds 2 numbers
     * @param {*} a the first number to add
     * @param {*} b the second number to add
     * @returns the beautiful result of my addition
     */
    function addNumbers(a, b) {
        return a + b;
    }


    return Controller.extend("f18programaticallyaddingelements.controller.Main", {
        onInit() {
            const oText = new Text();
            oText.setText("Hello there");

            this.byId("page").addContent(oText);
        },

        onClickMe() {
            const oText = new Text();
            oText.setText("Hello there");

            this.byId("page").addContent(oText);

            const result = addNumbers(2, 10);
        }
    });
});


