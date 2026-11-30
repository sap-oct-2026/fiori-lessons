sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("f9binding.controller.Main", {
        onInit() {

            const oModel = new JSONModel({
                school: {
                    name: "My aawesome School",
                    address: "some street",
                    email: "myschool@email.com",
                    faculty: [
                        {
                            name: "Joe Teacher"
                        },
                        {
                            name: "Jane Teacher"
                        }
                    ]
                }
            });

            this.getView().setModel(oModel);
        },
        onButtonTest() {
            this.byId("panelSchool").bindElement("/school");
        }
    });
});