sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/ui/model/Sorter"
], (Controller, JSONModel, MessageToast, Sorter) => {
    "use strict";

    return Controller.extend("f12sorting.controller.Main", {
        onInit() {
            const oModel = new JSONModel();
            oModel.loadData("/model/data.json");

            this.getView().setModel(oModel);
        },
        onSort() {
            // const oModel = this.getView().getModel();

            // const aPeople = oModel.getProperty("/people");
            // aPeople.sort((a, b) => {
            //     return a.firstName > b.firstName;
            // });
            // oModel.setProperty("/people", aPeople);

            const oBinding = this.byId("listPeople").getBinding("items");
            oBinding.sort(new Sorter("salary", true));
            // oBinding.sort([
            //     new Sorter("country", true),
            //     new Sorter("firstName")
            // ]);
        },
        onSelectSort() {
            const oSelect = this.byId("selectSortSalary");
            const sKey = oSelect.getSelectedKey();
            
            let bDescending = false;
            if (sKey === "desc") {
                bDescending = true;
            }

            const oBinding = this.byId("listPeople").getBinding("items");
            oBinding.sort(new Sorter("salary", bDescending));
        },
        onListItem(oEvent) {
            const oContext = oEvent.getSource().getBindingContext();
            const oSelectedPerson = oContext.getObject();
            
            MessageToast.show("Hi " + oSelectedPerson.firstName);
        }
    });
});