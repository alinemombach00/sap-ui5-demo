sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("demo.controller.Main", {

        onInit: function () {
            // Modelo de dados para sap.m.Table
            var oModel = new JSONModel({
                productsM: [
                    {
                        id: 1,
                        name: "Product A (sap.m)",
                        price: "100",
                        items: [
                            { id: 1, value: "Item A1" },
                            { id: 2, value: "Item A2" }
                        ]
                    },
                    {
                        id: 2,
                        name: "Product B (sap.m)",
                        price: "200",
                        items: [
                            { id: 1, value: "Item B1" },
                            { id: 2, value: "Item B2" }
                        ]
                    },
                    {
                        id: 3,
                        name: "Product C (sap.m)",
                        price: "300",
                        items: [
                            { id: 1, value: "Item C1" }
                        ]
                    }
                ],
                // Modelo de dados para sap.ui.table.Table
                productsUI: [
                    {
                        id: 1,
                        name: "Product X (sap.ui.table)",
                        price: "150",
                        items: [
                            { id: 1, value: "Item X1" },
                            { id: 2, value: "Item X2" }
                        ]
                    },
                    {
                        id: 2,
                        name: "Product Y (sap.ui.table)",
                        price: "250",
                        items: [
                            { id: 1, value: "Item Y1" }
                        ]
                    },
                    {
                        id: 3,
                        name: "Product Z (sap.ui.table)",
                        price: "350",
                        items: [
                            { id: 1, value: "Item Z1" },
                            { id: 2, value: "Item Z2" },
                            { id: 3, value: "Item Z3" }
                        ]
                    }
                ]
            });

            this.getView().setModel(oModel);
        },

        // Handlers para sap.m.Table
        onAddItemM: function (oEvent) {
            var oButton = oEvent.getSource();
            var oContext = oButton.getBindingContext();
            var sPath = oContext.getPath();
            var oModel = this.getView().getModel();
            var aItems = oModel.getProperty(sPath + "/items");

            var iNewId = aItems.length > 0 ? Math.max(...aItems.map(i => i.id)) + 1 : 1;

            aItems.push({
                id: iNewId,
                value: "New Item " + iNewId
            });

            oModel.setProperty(sPath + "/items", aItems);
        },

        onDeleteItemM: function (oEvent) {
            var oItem = oEvent.getParameter("listItem");
            var oModel = this.getView().getModel();

            var oListItemContext = oItem.getBindingContext();
            var sListItemPath = oListItemContext.getPath();

            var aPathParts = sListItemPath.split("/");
            var iItemIndex = parseInt(aPathParts[aPathParts.length - 1]);

            aPathParts.pop();
            var sItemsPath = aPathParts.join("/");

            var aItems = oModel.getProperty(sItemsPath);
            aItems.splice(iItemIndex, 1);
            oModel.setProperty(sItemsPath, aItems);
        },

        // Handlers para sap.ui.table.Table
        onAddItemUI: function (oEvent) {
            var oButton = oEvent.getSource();
            var oContext = oButton.getBindingContext();
            var sPath = oContext.getPath();
            var oModel = this.getView().getModel();
            var aItems = oModel.getProperty(sPath + "/items");

            var iNewId = aItems.length > 0 ? Math.max(...aItems.map(i => i.id)) + 1 : 1;

            aItems.push({
                id: iNewId,
                value: "New Item " + iNewId
            });

            oModel.setProperty(sPath + "/items", aItems);
        },

        onDeleteItemUI: function (oEvent) {
            var oItem = oEvent.getParameter("listItem");
            var oModel = this.getView().getModel();

            var oListItemContext = oItem.getBindingContext();
            var sListItemPath = oListItemContext.getPath();

            var aPathParts = sListItemPath.split("/");
            var iItemIndex = parseInt(aPathParts[aPathParts.length - 1]);

            aPathParts.pop();
            var sItemsPath = aPathParts.join("/");

            var aItems = oModel.getProperty(sItemsPath);
            aItems.splice(iItemIndex, 1);
            oModel.setProperty(sItemsPath, aItems);
        }

    });
});
