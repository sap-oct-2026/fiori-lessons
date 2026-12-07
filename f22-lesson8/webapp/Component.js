sap.ui.define([
    "sap/ui/core/UIComponent",
    "f22lesson8/model/models",
    "sap/ui/model/json/JSONModel"
], (UIComponent, models, JSONModel) => {
    "use strict";

    return UIComponent.extend("f22lesson8.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // set the data model
            // that can be used by all Controllers
            const oModel = new JSONModel();
            oModel.loadData("/model/data.json");
            this.setModel(oModel);

            console.log(this.getModel());

            // enable routing
            this.getRouter().initialize();
        }
    });
});