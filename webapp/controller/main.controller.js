sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent"
], (Controller,UIComponent) => {
    "use strict";

    return Controller.extend("project1.controller.main", {
        onInit() {
        },
        onPressTile1(oEvent){
            let oRouter = UIComponent.getRouterFor(this);
            oRouter.navTo("ViewList");   
        },
        onPressTile2(){
            let oRouter = UIComponent.getRouterFor(this);
            oRouter.navTo("ViewPedidos");   
        }
    });
});