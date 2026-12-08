sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("f22lesson8.controller.Detail", {
        onInit() {
            console.log("WELCOME TO DETAIL!");

            const router = this.getOwnerComponent().getRouter();
            router.getRoute("RouteDetail").attachPatternMatched(this.onPatternMatched, this);
        },

        onPatternMatched(oEvent) {
           const visitId = oEvent.getParameter("arguments").visitId;
           
            const aVisits = this.getView().getModel().getProperty("/visits");


            
            const index = aVisits.findIndex((value) => {
                return visitId === value.id;
            });
            
            this.byId("panelVisit").bindElement("/visits/" + index);
        }
    });
});