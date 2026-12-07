sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("f20simplenavcontainer.controller.Main", {


        onInit() {


            const oModel = new JSONModel();
            oModel.loadData("/model/data.json");

            this.getView().setModel(oModel);

        },

        onListItem(oEvent) {
            // UPDAte thE DATA IN THE DETAIL
            const sPath = oEvent.getSource().getBindingContext().getPath();
            this.byId("panelDetail").bindElement(sPath);

            // NOW NAVIGATE TO THE PAGE
            this.byId("navcPresents").to(this.byId("page2"), "flip");
        },

        onBack() {
            // console.log("YO");
            this.byId("navcPresents").back();
        }
    });
});