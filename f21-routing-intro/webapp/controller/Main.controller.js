sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("f21routingintro.controller.Main", {
        onInit() {
            console.log("STARTED THE MAIN CONTROLLER");
        },

        onSettings() {
            
            const router = this.getOwnerComponent().getRouter();
            router.navTo("RouteSettings");
            
        }
    });
});