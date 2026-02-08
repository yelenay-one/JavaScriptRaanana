/// <reference path="new_intoit.global.js" />
/// <reference path="msxrmtools.xrm.page.2016.js" />

function Form_onsave() {
    Xrm.Page.getAttribute("new_ahrairehev").setSubmitMode("always");
}

function Form_onload() {
    if (Xrm.Page.ui.getFormType() == 1 || Xrm.Page.ui.getFormType() == 5) {
        Xrm.Page.getControl("new_ahrairehev").setDisabled(true);
        if (Xrm.Page.getAttribute("new_misparrehev").getValue() != null)
            Xrm.Page.getAttribute("new_misparrehev").fireOnChange();
    }
    else {
        Xrm.Page.getControl("new_ahrairehev").setDisabled(true);
        Xrm.Page.getControl("new_misparrehev").setDisabled(true);
        Xrm.Page.getControl("new_shemmaleahrairehev").setDisabled(true);
    }
}

function new_misparrehev_onchange() {
    Xrm.Page.getControl("new_ahrairehev").setDisabled(false);
    if (Xrm.Page.getAttribute("new_misparrehev").getValue() != null) {
        try {
            var car = Xrm.Page.getAttribute("new_misparrehev").getValue()[0].id;
            var res = IntoIt.Global.retrieve("New_KartisRehev", car, "New_ShemMishpaha,New_ShemPrati,new_teudatzehut1");

            if (res) {
                var s2 = res.New_ShemPrati;
                var s1 = res.New_ShemMishpaha;

                Xrm.Page.getAttribute("new_shemmaleahrairehev").setValue(s1 + "  " + s2);
                Xrm.Page.getAttribute("new_shemmalenahagbeethateuna").setValue(s1 + "  " + s2);

                var driverName = res.new_teudatzehut1;
                IntoIt.Page.setLookup("new_ahrairehev", driverName.Id, driverName.Name, driverName.LogicalName);
                Xrm.Page.getControl("new_ahrairehev").setDisabled(true);
                IntoIt.Page.setLookup("new_nahagbeethateuna", driverName.Id, driverName.Name, driverName.LogicalName);
            }
            else {
                alert("Cannot insert correct driver id!");
            }
        }
        catch (e) {
            if (Xrm.Page.ui.getFormType() == 1) {
                alert("לא ניתן לשייך רכב ללא הנהג האחראי");
            }
            Xrm.Page.getControl("new_ahrairehev").setDisabled(true);
        }
    }
}

function new_taarihhateuna_onchange() {
    var driverName = "";
    Xrm.Page.getControl("new_ahrairehev").setDisabled(false);

    if (Xrm.Page.getAttribute("new_misparrehev").getValue() != null) {
        var car = Xrm.Page.getAttribute("new_misparrehev").getValue()[0].id;
        var res = IntoIt.Global.retrieveMultiple("New_Hashala", "New_Adtaarih,new_hashala,New_Metaarih,New_ShemHanaag,new_teudatzeut", "new_hashala/Id eq (guid'" + car + "')");
        var yeshhashala = 0;
        if (res != null) {
            for (i = 0; i < res.length; i++) {
                var me = IntoIt.Global.convertRestDateToDateTime(res[i].New_Metaarih);
                if (res[i].New_Adtaarih != null) {
                    var ad = IntoIt.Global.convertRestDateToDateTime(res[i].New_Adtaarih);
                    var name = res[i].New_ShemHanaag;
                    var from_me = me;
                    var from_ad = ad;
                    driverName = res[i].new_teudatzeut;

                    var taarihhateuna = Xrm.Page.getAttribute('new_taarihhateuna').getValue();
                    if (taarihhateuna > from_me && taarihhateuna < from_ad) {
                        yeshhashala = 1;
                        break;
                    }
                }
                else {
                    var name = res[i].New_ShemHanaag;
                    var from_me = me;
                    var taarihhateuna = Xrm.Page.getAttribute('new_taarihhateuna').getValue();
                    driverName = res[i].new_teudatzeut;

                    if (taarihhateuna > from_me) {
                        yeshhashala = 1;
                        break;
                    }
                }
            }
        }

        if (yeshhashala == 1) {
            var res1 = IntoIt.Global.retrieve("Account", driverName.Id, "AccountId,Name,New_ShemMishpaha,New_ShemPrati");
            if (res1) {
                var shemm = res1.New_ShemMishpaha;
                var shemp = res1.New_ShemPrati;
                var sss = shemm.text + " " + shemp.text;
                Xrm.Page.getAttribute("new_shemmalenahagbeethateuna").setValue(sss);
                IntoIt.Page.setLookup("new_ahrairehev", driverName.Id, driverName.Name, driverName.LogicalName);
                Xrm.Page.getControl("new_ahrairehev").setDisabled(true);
                IntoIt.Page.setLookup("new_nahagbeethateuna", driverName.Id, driverName.Name, driverName.LogicalName);
            }
            else {
                alert("Cannot insert correct driver name!");
            }
        }

        var res1 = IntoIt.Global.retrieveMultiple("New_Hatima", "New_AdTaarih,new_hatima,New_MeTaarih,New_ShemPrati,new_teudatzehut", "new_hatima/Id eq (guid'" + car + "')");
        if (res1) {
            for (i = 0; i < res1.length; i++) {
                var me = IntoIt.Global.convertRestDateToDateTime(res1[i].New_MeTaarih);
                if (res1[i].New_MeTaarih != null) {
                    var ad = IntoIt.Global.convertRestDateToDateTime(res1[i].New_AdTaarih);
                    var name = res1[i].New_ShemPrati;
                    var from_me = me;
                    var from_ad = ad;
                    driverName = res1[i].new_teudatzehut;

                    var taarihhateuna = Xrm.Page.getAttribute('new_taarihhateuna').getValue();
                    if (taarihhateuna > from_me && taarihhateuna < from_ad) {
                        break;
                    }
                }
                else {
                    var name = res1[i].New_ShemPrati;
                    var from_me = me;
                    var taarihhateuna = Xrm.Page.getAttribute('new_taarihhateuna').getValue();
                    driverName = res1[i].new_teudatzehut;

                    if (taarihhateuna > from_me) {
                        break;
                    }
                }
            }
        }

        var res2 = IntoIt.Global.retrieve("Account", driverName.Id, "AccountId,Name,New_ShemMishpaha,New_ShemPrati");
        if (res2) {
            var shemm = res2.New_ShemMishpaha;
            var shemp = res2.New_ShemPrati;
            var sss = shemm + " " + shemp;

            IntoIt.Page.setLookup("new_ahrairehev", driverName.Id, driverName.Name, driverName.LogicalName);
            Xrm.Page.getControl("new_ahrairehev").setDisabled(true);
            if (yeshhashala == 0) {
                Xrm.Page.getAttribute("new_shemmalenahagbeethateuna").setValue(sss);
                IntoIt.Page.setLookup("new_nahagbeethateuna", driverName.Id, driverName.Name, driverName.LogicalName);
            }
        }
        else {
            alert("Cannot insert correct driver name!");
        }
    }
}

function new_nahagbeethateuna_onchange() {
    if (Xrm.Page.getAttribute("new_nahagbeethateuna").getValue() != null) {
        var driverName = Xrm.Page.getAttribute("new_nahagbeethateuna").getValue()[0];
        var res = IntoIt.Global.retrieve("Account", driverName.id, "New_ShemMishpaha,New_ShemPrati");
        if (res) {
            Xrm.Page.getAttribute("new_shemmalenahagbeethateuna").setValue(res.New_ShemMishpaha + "  " + res.New_ShemPrati);
        }
        else {
            alert("Cannot insert correct driver name!");
        }
    }
}

function new_shemmalenahagbeethateuna_onchange() {
    Xrm.Page.getAttribute("new_nahagbeethateuna").fireOnChange();
}