sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("f25odataintro.controller.Main", {
       
        onInit: function () {
            // Business records come from the default OData V4 model.
            // The named JSONModel contains only presentation state.
            const oViewModel = new JSONModel({
                hasSelection: false,
                showHint: true,
                loadedText: "Loading travels..."
            });

            this.getView().setModel(oViewModel, "view");

        },

         onListUpdateFinished: function () {
            // With growing enabled, this is the number CURRENTLY loaded,
            // not necessarily the total number on the backend.
            
            const iLoaded = this.byId("travelList").getItems().length;

            this.getView().getModel("view").setProperty(
                "/loadedText",
                "Currently displayed: " + iLoaded + " travel(s)"
            );
        },

        onQueryChange: function () {
            this._applyServerQuery();
        },

        _applyServerQuery: function () {
            const sDestination = this.byId("destinationSearch").getValue().trim();
            const sStatus = this.byId("statusSelect").getSelectedKey();
            const sOrderBy = this.byId("sortSelect").getSelectedKey();

            const aFilters = [];

            if (sStatus !== "All") {
                // aFilters.push("status eq '" + sStatus + "'");
                aFilters.push(`status eq '${sStatus}'`);
            }

            if (sDestination) {
                // OData string literals escape an apostrophe by doubling it.
                const sSafeDestination = sDestination.replaceAll("'", "''");
                aFilters.push(
                    "contains(destination,'" + sSafeDestination + "')"
                );
            }

            // The previously selected row may disappear after filtering.
            this.byId("detailPanel").setBindingContext(null);
            const oViewModel = this.getView().getModel("view");
            oViewModel.setProperty("/hasSelection", false);
            oViewModel.setProperty("/showHint", true);

            const oListBinding = this.byId("travelList")
                .getBinding("items");

            console.log(aFilters);

            // Changing OData V4 binding parameters triggers a fresh read.
            // undefined REMOVES the $filter when all filters are cleared.
            oListBinding.changeParameters({
                "$filter": aFilters.length ? aFilters.join(" and ") : undefined,
                "$orderby": sOrderBy
            });
        },

        onFilterTest() {
            const oListBinding = this.byId("travelList").getBinding("items");

            oListBinding.changeParameters({
                "$filter": "contains(destination, 'a') and status eq 'Confirmed'"
            });
        },

        onReset: function () {
            this.byId("destinationSearch").setValue("");
            this.byId("statusSelect").setSelectedKey("All");
            this.byId("sortSelect").setSelectedKey("travelNumber asc");
            this._applyServerQuery();
        },

        onTravelPress: function (oEvent) {
            const oTravelContext = oEvent.getSource().getBindingContext();

            // Give the detail Panel the SAME entity context as the row.
            // Its relative bindings now resolve to this Travel.
            this.byId("detailPanel").setBindingContext(oTravelContext);

            const oViewModel = this.getView().getModel("view");
            oViewModel.setProperty("/hasSelection", true);
            oViewModel.setProperty("/showHint", false);
        }

    });
});
