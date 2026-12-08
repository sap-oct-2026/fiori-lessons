sap.ui.define([
    "sap/ui/core/UIComponent",
    "f23lesson8complete/model/models",
    "sap/ui/model/json/JSONModel"

], (UIComponent, models, JSONModel) => {
    "use strict";

  const oData = {
        visits: [
            {
                id: "V-1001",
                customer: "Nordic Foods LALALALALA YAY!!!!!!",
                site: "Porto distribution centre",
                technician: "Ana Martins",
                date: "2026-12-03",
                status: "Scheduled",
                notes: "Inspect the cooling system before the next delivery.",
                tasks: [
                    { title: "Check compressor", status: "Open" },
                    { title: "Record temperatures", status: "Open" }
                ]
            },
            {
                id: "V-1002",
                customer: "Atlantic Pharmacy",
                site: "Gaia warehouse",
                technician: "Bruno Costa",
                date: "2026-12-04",
                status: "In Progress",
                notes: "Replace the faulty door sensor.",
                tasks: [
                    { title: "Test door sensor", status: "Done" },
                    { title: "Install new sensor", status: "Open" }
                ]
            },
            {
                id: "V-1003",
                customer: "Green Offices",
                site: "Matosinhos office",
                technician: "Carla Silva",
                date: "2026-12-07",
                status: "Scheduled",
                notes: "Routine maintenance visit.",
                tasks: [
                    { title: "Inspect ventilation", status: "Open" }
                ]
            }
        ]
    };

    return UIComponent.extend("f23lesson8complete.Component", {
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

            const oModel = new JSONModel(oData);
            this.setModel(oModel);

            // enable routing
            this.getRouter().initialize();
        }
    });
});