sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("f17lesson7.controller.Main", {
        
        _pBookingDialog: undefined,

        onInit() {
            const oBookingModel = new JSONModel({
                nextId: 4,
                rooms: [
                    { key: "focus", name: "Focus Room", capacity: 4 },
                    { key: "team", name: "Team Room", capacity: 10 },
                    { key: "conference", name: "Conference Room", capacity: 20 }
                ],
                bookings: [
                    { id: 1, title: "Daily stand-up", roomKey: "focus", roomName: "Focus Room", attendees: 4, notes: "" },
                    { id: 2, title: "Sprint planning", roomKey: "team", roomName: "Team Room", attendees: 8, notes: "Bring planning board" },
                    { id: 3, title: "Quarterly review", roomKey: "conference", roomName: "Conference Room", attendees: 16, notes: "" }
                ]
            });
            this.getView().setModel(oBookingModel);

            const oEditorModel = new JSONModel({
                editingId: null,
                dialogTitle: "New booking",
                draft: { title: "", roomKey: "team", attendees: "1", notes: "" }
            });
            this.getView().setModel(oEditorModel, "editor");
        },

        onNewBooking: function() {
            this.getView().getModel("editor").setData({
                editingId: null,
                dialogTitle: "New booking",
                draft: { title: "", roomKey: "focus", attendees: "1", notes: "" }
            });
            this._openBookingDialog();
        },

         onEditBooking: function (oEvent) {
            const oBooking = oEvent.getSource().getBindingContext().getObject();

            this.getView().getModel("editor").setData({
                editingId: oBooking.id,
                dialogTitle: "Edit booking",
                draft: {
                    title: oBooking.title,
                    roomKey: oBooking.roomKey,
                    attendees: String(oBooking.attendees),
                    notes: oBooking.notes
                }
            });
            this._openBookingDialog();
        },

        _openBookingDialog: async function () {
            if (!this._pBookingDialog) {
                this._pBookingDialog = this.loadFragment({
                    name: "f17lesson7.fragment.BookingDialog"
                });
            }

            // const oDialog = await this._pBookingDialog;
            await this._pBookingDialog;
            const oDialog = this.byId("bookingDialog");
            
            // this._clearErrors();
            oDialog.open();
        },

        onCancelBooking: function () {
            this.byId("bookingDialog").close();
            this.getView().getModel("editor").setProperty("/editingId", null);
        },
    });
});