// sap.ui.define([
//     "sap/m/MessageToast"
// ], function(MessageToast) {
//     'use strict';

//     return {
//         onApplyCarrierFilter: function(oEvent) {
//             MessageToast.show("Custom handler invoked.");
//         }
//     };
// });

sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/MessageToast"
], function (Controller, Filter, FilterOperator, MessageToast) {
    "use strict";

    return Controller.extend("nttdata.zflightdetails.ext.controller.ListReportExt", {

        onApplyCarrierFilter: function () {
            // get startup parameters
            var oComponentData = this.getOwnerComponent().getComponentData();
            if (oComponentData && oComponentData.startupParameters) {
                var sCarrierId = oComponentData.startupParameters.CarrierId && oComponentData.startupParameters.CarrierId[0];

                if (sCarrierId) {
                    // get SmartTable
                    var oSmartTable = this.byId("ListReportTable");
                    var oTable = oSmartTable.getTable();

                    // create filter
                    var oFilter = new Filter("Carrid", FilterOperator.EQ, sCarrierId);

                    // apply filter
                    var oBinding = oTable.getBinding("items");
                    if (oBinding) {
                        oBinding.filter([oFilter]);
                        MessageToast.show("Filtered by CarrierId: " + sCarrierId);
                    }
                } else {
                    MessageToast.show("No CarrierId parameter received.");
                }
            }
        }
    });
});
