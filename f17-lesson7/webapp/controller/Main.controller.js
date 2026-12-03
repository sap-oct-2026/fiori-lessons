sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], (Controller, JSONModel, MessageToast, MessageBox) => {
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

        onDeleteBooking: function (oEvent) {
            const oBooking = oEvent.getSource().getBindingContext().getObject();
            
            const deleteId = oBooking.id;

            const oBookingModel = this.getView().getModel();
            const aBookings = oBookingModel.getProperty("/bookings");

            MessageBox.confirm(`Delete booking ${oBooking.title}?`, {
                onClose: function(sAction) {
                    if (sAction !== "OK") {
                        return;
                    }
                    
                    const aFilteredBookings = aBookings.filter((value) => {
                        if (deleteId !== value.id) {
                            return true;
                        } else {
                            return false;
                        }
                    });

                    oBookingModel.setProperty("/bookings", aFilteredBookings);
                    MessageToast.show("Booking deleted");

                }
            });
        },

        onSaveBooking: function () {
            // Getting access to both models that are bound to the view
            const oDataModel = this.getView().getModel();
            const oEditorModel = this.getView().getModel("editor");

            // Get all the data that the user wrote in the inputs
            // it is bound to the draft property object
            const oDraft = oEditorModel.getProperty("/draft");


            
            const sTitle = oDraft.title.trim();
            const iAttendees = Number(oDraft.attendees);
            const oRoom = oDataModel.getProperty("/rooms").find(function (oItem) {
                return oItem.key === oDraft.roomKey;
            });

            this._clearErrors();


            // VAlIDATION START
            if (!sTitle) {
                this.byId("bookingTitleInput").setValueState("Error");
                this.byId("bookingTitleInput").setValueStateText("Enter a meeting title.");
                this.byId("bookingTitleInput").focus();
                return;
            }
            if (!Number.isInteger(iAttendees) || iAttendees < 1) {
                this.byId("bookingAttendeesInput").setValueState("Error");
                this.byId("bookingAttendeesInput").setValueStateText("Enter a whole number greater than zero.");
                this.byId("bookingAttendeesInput").focus();
                return;
            }
            if (!oRoom || iAttendees > oRoom.capacity) {
                this.byId("bookingAttendeesInput").setValueState("Error");
                this.byId("bookingAttendeesInput").setValueStateText(
                    oRoom ? "This room holds at most " + oRoom.capacity + " people." : "Select a room."
                );
                this.byId("bookingAttendeesInput").focus();
                return;
            }

            // VALIDATION END

            // The editiingId tells us if it's a new one or not
            // because when clicking the NewButton we set EditingId to `null`
            // when clicking an edit button we set the EditingId to the ObjectId that we are editing
            const iEditingId = oEditorModel.getProperty("/editingId");
            const aBookings = oDataModel.getProperty("/bookings");

            // oSaves is the object we now want to put in the array
            const oSaved = {
                id: iEditingId === null ? oDataModel.getProperty("/nextId") : iEditingId,
                title: sTitle,
                roomKey: oRoom.key,
                roomName: oRoom.name,
                attendees: iAttendees,
                notes: oDraft.notes
            };

            // if EditingId is null it's a new object at the end of the array
            // if not, we replace the object inside the array
            if (iEditingId === null) {
            
                oDataModel.setProperty("/bookings", aBookings.concat(oSaved));
                oDataModel.setProperty("/nextId", oSaved.id + 1);
            
            } else { // we will save an edit
                
                const iIndex = aBookings.findIndex(function (oBooking) {
                    return oBooking.id === iEditingId;
                });
                if (iIndex === -1) {
                    MessageBox.error("This booking is no longer available.");
                    return;
                }
                oDataModel.setProperty("/bookings/" + iIndex, oSaved);
            }

            this.byId("bookingDialog").close();
            MessageToast.show("Booking saved");
        },

        _clearErrors: function() {
            this.byId("bookingTitleInput").setValueState("None");
            this.byId("bookingAttendeesInput").setValueState("None");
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
            
            this._clearErrors();
            oDialog.open();
        },

        onCancelBooking: function () {
            this.byId("bookingDialog").close();
            this.getView().getModel("editor").setProperty("/editingId", null);
        },
    });
});