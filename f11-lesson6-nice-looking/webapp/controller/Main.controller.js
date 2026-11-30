sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/Sorter"
], function (Controller, JSONModel, Filter, FilterOperator, Sorter) {
    "use strict";

    return Controller.extend("f11lesson6nicelooking.controller.Main", {
        onInit: function () {
            const oModel = new JSONModel();
            this.getView().setModel(oModel, "orders");

            const sUrl = sap.ui.require.toUrl(
                "f11lesson6nicelooking/model/orders.json"
            );
            oModel.loadData(sUrl);
        },

        onOrderPress: function (oEvent) {
            const oRow = oEvent.getParameter("listItem");
            const oContext = oRow.getBindingContext("orders");
            const sPath = oContext.getPath();

            const oDetailsPanel = this.byId("detailsPanel");
            oDetailsPanel.bindElement({
                path: sPath,
                model: "orders"
            });
            oDetailsPanel.setVisible(true);
        }
    });
});