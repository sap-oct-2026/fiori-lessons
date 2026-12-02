sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("f14propertyupdate.controller.Main", {
        onInit() {

            const oModel = new JSONModel({
                name: "Joe",
                age: 30
            });

            this.getView().setModel(oModel);
        },

        onButton() {
        
            const oModel = this.getView().getModel();
            const data = oModel.getData();

            oModel.setProperty("/name", data.name + "!");
        }
    });
});