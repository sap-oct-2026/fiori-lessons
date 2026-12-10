sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
], (Controller, JSONModel) => {
    "use strict";


    return Controller.extend("f24fetchexample.controller.Main", {
        onInit() {
            const oModel = new JSONModel();
            this.getView().setModel(oModel);

            // this.onLoadData();
        },

        async onLoadData() {
            const baseURL = "https://fiori-training.codingwithhelder.com/odata/v4/travel";
            const url = baseURL + "/Travels?$orderby=destination asc";

            const response = await fetch(url);
            const result = await response.json();

            const oModel = this.getView().getModel();
            oModel.setData(result);
        }
    });
});