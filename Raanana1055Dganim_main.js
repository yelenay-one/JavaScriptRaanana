/// <reference path="MSXRMTOOLS.Xrm.Page.2016.js" />

function Form_onload() {
    Xrm.Page.getControl("new_kilometers").setVisible(false);
    Xrm.Page.getControl("new_month").setVisible(false);
    Xrm.Page.getControl("new_kvutzatshovishimush").setVisible(false);
}

function Form_onsave() {
    if (Xrm.Page.getAttribute("new_mirvahtipulim").getValue()) {
        var newKmValue = Xrm.Page.getAttribute("new_mirvahtipulim").getText();
        newKmValue = newKmValue.replace(",", "");
        Xrm.Page.getAttribute("new_kilometers").setValue(parseFloat(newKmValue));
    }
    else
        Xrm.Page.getAttribute("new_kilometers").setValue(0);

    if (Xrm.Page.getAttribute("new_mirvahtipulimbehodashim").getValue()) {
        var newKmValue = Xrm.Page.getAttribute("new_mirvahtipulimbehodashim").getText();
        Xrm.Page.getAttribute("new_month").setValue(newKmValue);
    }
    else
        Xrm.Page.getAttribute("new_month").setValue("0");

    if (Xrm.Page.getAttribute("new_kvuza").getValue()) {
        var newKmValue = Xrm.Page.getAttribute("new_kvuza").getText();
        Xrm.Page.getAttribute("new_kvutzatshovishimush").setValue(newKmValue);
    }
    else
        Xrm.Page.getAttribute("new_kvutzatshovishimush").setValue("0");

    if (!Xrm.Page.getAttribute("new_maakavbdikatblamim1").getValue())
        Xrm.Page.getAttribute("new_maakavbdikatblamim1").setValue(false);
}
