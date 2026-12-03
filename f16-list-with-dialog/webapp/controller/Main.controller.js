sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], (Controller, JSONModel, MessageToast) => {
    "use strict";

    return Controller.extend("f16listwithdialog.controller.Main", {
        
        presentDialog: undefined,

        onInit() {
            const oModel = new JSONModel();
            oModel.loadData("/model/data.json");

            this.getView().setModel(oModel);
        },

        async onPresentSelected(oEvent) {

            if (!this.presentDialog) {
                this.presentDialog = this.loadFragment({
                    name: "f16listwithdialog.fragment.PresentDialog"
                });
            }
            
            const dialog = await this.presentDialog;

            dialog.open();

            const oContext = oEvent.getSource().getBindingContext();
            const sPath = oContext.getPath();
            // const oPresent = oContext.getObject();
            
            // MessageToast.show(oPresent.name);

            this.byId("vbox1").bindElement(sPath);
            
        },

        onCloseDialog() {
            this.byId("dialogPresentDetails").close();
        },

        onBB1() {

         

            this.byId("dd2").open();
        }
    });
});