sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("f23lesson8complete.controller.Main", {
        onInit() {

        },

        onOpenVisit(oEvent) {
            const oContext = oEvent.getSource().getBindingContext();
            const sVisitId = oContext.getProperty("id");

            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteDetail", {
                detail: sVisitId
            });

        }
    });
});