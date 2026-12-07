sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("f22lesson8.controller.Main", {
        onInit() {

        },
        onListVist(oEvent) {
            const oVisit = oEvent.getSource().getBindingContext().getObject();
            
            const router = this.getOwnerComponent().getRouter();
            router.navTo("RouteDetail", {
                visitId: oVisit.id
            });
        }
    });
});