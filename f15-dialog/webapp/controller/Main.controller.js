sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("f15dialog.controller.Main", {
        onInit() {
        },
        onOpenDialog() {
            this.byId("dialog1").open();
        },
        onSave() {
            console.log("YOU CLICKED SAVE!");
        },
        onCancel() {
            this.byId("dialog1").close();
        }
    });
});