sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], (Controller, MessageToast, MessageBox) => {
    "use strict";

    return Controller.extend("f26localserver.controller.Main", {
        onInit() {
        },

        // async onDeleteTravelFetchExample(oEvent) {
        //     const oTravel = oEvent.getParameter("listItem").getBindingContext().getObject();
            
        //     const url = `http://localhost:4004/odata/v4/travel/Travels(${oTravel.ID})`;
        //     const response = await fetch(url, {
        //         method: "DELETE"
        //     });
        //     const result = await response.json();
        //     console.log(result);

        //     MessageToast.show(url);
        // }

        onDeleteTravel(oEvent) {
            const oContext = oEvent.getParameter("listItem").getBindingContext();

            MessageBox.confirm("ARE YOU SURE?", {
                onClose(sAction) {
                    if (sAction === "OK") {
                        oContext.delete("$direct");
                    }
                }
            });
            
        },

        // async onCreateTravelWithFetch() {
        //     const url = `http://localhost:4004/odata/v4/travel/Travels`;

        //     const oTravel = {
        //         "travelNumber": "MT-0001",
        //         "description": "VACATION YO!",
        //         "destination": "Sofa",
        //         "startDate": "2026-12-24",
        //         "endDate": "2026-12-26"
        //     };

        //     const response = await fetch(url, {
        //         method: "POST",
        //         headers: {
        //             "content-type": "application/json"
        //         },
        //         body: JSON.stringify(oTravel)
        //     });
        //     const result = await response.json();

        //     console.log(result);
        // }

        onCreateTravel() {
            const oTravel = {
                "travelNumber": "MT-0001",
                "description": "VACATION YO!",
                "destination": "Sofa",
                "startDate": "2026-12-24",
                "endDate": "2026-12-26"
            };

            this.byId("listTravels").getBinding("items").create(oTravel);
        }
    });
});