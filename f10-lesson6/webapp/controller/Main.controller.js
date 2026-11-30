sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("f10lesson6.controller.Main", {
        onInit() {
            const oModel = new JSONModel();
            oModel.loadData("/model/orders.json");

            this.getView().setModel(oModel);
        },
        onOrderPress(oEvent) {
            // console.log(oContext);
            // console.log(oContext.getPath());
            // console.log(oContext.getObject());

            const oContext = oEvent.getSource().getBindingContext();
            const sPath = oContext.getPath();

            this.byId("panelDetails").bindElement(sPath);
            this.byId("panelDetails").setVisible(true);
        }
    });
});