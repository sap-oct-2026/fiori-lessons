sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
], (Controller, JSONModel, Filter, FilterOperator) => {
    "use strict";

    return Controller.extend("f13filtering.controller.Main", {
        onInit() {
            const oModel = new JSONModel();
            oModel.loadData("/model/data.json");

            this.getView().setModel(oModel);
        },
        onFilter() {
            const oBinding = this.byId("listPeople").getBinding("items");

            const oFilter = new Filter(
                "firstName",
                 FilterOperator.StartsWith, 
                 "Ar"
            );

            oBinding.filter(oFilter);
        },
        onClear() {
            const oBinding = this.byId("listPeople").getBinding("items");
            oBinding.filter([]);

            this.byId("inputSearch").setValue("");
        },
        onSearchChange() {
            const sText = this.byId("inputSearch").getValue();
            // console.log(sText);

            const oBinding = this.byId("listPeople").getBinding("items");

            const oFilterFirstName = new Filter("firstName", FilterOperator.Contains, sText);
            const oFilterLastName = new Filter("lastName", FilterOperator.Contains, sText);

            // We can create a filter with an array of other filters
            // the second argument after that array
            // is a boolean, true means AND, false means OR
            oBinding.filter(new Filter([
                oFilterFirstName,
                oFilterLastName
            ], true));

        }
    });
});