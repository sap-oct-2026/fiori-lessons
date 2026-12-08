sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("f23lesson8complete.controller.Detail", {
        onInit() {
            const oRoute = this.getOwnerComponent().getRouter().getRoute("RouteDetail");
            oRoute.attachPatternMatched(this.onRouteMatched, this);
        },

        onRouteMatched(oEvent) {
            const oArguments = oEvent.getParameter("arguments");
            const visitId = oArguments.detail;

            const aVisits = this.getView().getModel().getProperty("/visits");
            
            // let foundIndex = -1;
            // for (let i = 0; i < aVisits.length; i++) {
            //     if (aVisits[i].id === visitId) {
            //         foundIndex = i;
            //         break;
            //     }
            // }
            // console.log(foundIndex);

            const foundIndex = aVisits.findIndex((value) => value.id === visitId);
            this.byId("detailContent").bindElement("/visits/" + foundIndex);
        }
    });
});