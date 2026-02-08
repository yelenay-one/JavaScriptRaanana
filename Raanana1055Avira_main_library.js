/// <reference path="msxrmtools.xrm.page.2016.js" />
/// <reference path="new_intoit.global.js" />

function Form_onload() {
    if (Xrm.Page.ui.getFormType() == 1 && Xrm.Page.getAttribute("new_misparrehev").getValue() != null)
        Xrm.Page.getAttribute("new_misparrehev").fireOnChange();
}

function new_misparrehev_onchange() {
    if (Xrm.Page.getAttribute("new_misparrehev").getValue() != null) {
        try {
            var car = Xrm.Page.getAttribute("new_misparrehev").getValue()[0];
            var res = IntoIt.Global.retrieve("New_KartisRehev", car.id, "new_teudatzehut1,New_ShemPrati,New_ShemMishpaha");

            if (res) {
                var s2 = (res.New_ShemPrati) ? res.New_ShemPrati : "";
                var s1 = (res.New_ShemMishpaha) ? res.New_ShemMishpaha : "";

                Xrm.Page.getAttribute("new_teudatzehut").setValue(s1 + " " + s2);
                Xrm.Page.getAttribute("new_shemahrayrehev").setValue(s1 + " " + s2);

                var driverName = res.new_teudatzehut1;
                var res1 = IntoIt.Global.retrieve("Account", driverName.Id, "Name,AccountId");
                if (res1) {
                    IntoIt.Page.setLookup("new_naagbeethaavira", res1.AccountId, res1.Name, "account");
                    Xrm.Page.getAttribute("new_teudatzehutahrayrehev").setValue(res1.Name);

                    Xrm.Page.getControl("new_teudatzehutahrayrehev").setDisabled(true);
                    Xrm.Page.getControl("new_shemahrayrehev").setDisabled(true);
                }
                else {
                    alert("Cannot insert correct driver name!");
                }
            }
            else {
                alert("Cannot insert correct driver id!");
            }
        }
        catch (e) {
            alert("לא ניתן לשייך רכב ללא הנהג האחראי");
        }
    }
}

function new_taarihavira_onchange() {
    var driverName = "";
    var yeshhashala = 0;
    reverse = function (strIn, isMinutes) {
        return strIn;
        var strOut = "";
        var str = "";

        if (isMinutes) {
            str = strIn.substring(0, 19);
            strDate = str.substr(5, 2) + "/" + str.substr(8, 2) + "/" + str.substr(0, 4);
            strOut = new Date(strDate);
            strOut.setHours(str.substr(11, 2));
            strOut.setMinutes(str.substr(14, 2));
        }
        else {
            str = strIn.substring(0, 10);
            strDate = str.substr(5, 2) + "/" + str.substr(8, 2) + "/" + str.substr(0, 4);
            strOut = new Date(strDate);
        }
        return strOut;
    }

    if (Xrm.Page.getAttribute("new_misparrehev").getValue() != null) {
        var car = Xrm.Page.getAttribute("new_misparrehev").getValue()[0];

        var res = IntoIt.Global.retrieveMultiple("New_Hashala", "New_Metaarih,New_Adtaarih,new_hashala,new_teudatzeut", "new_hashala/Id eq (guid'" + car.id + "')");
        if (res != null) {

            //check if in the date of the avira the car was in hashala
            for (i = 0; i < res.length; i++) {
                var me = IntoIt.Global.convertRestDateToDateTime(res[i].New_Metaarih);

                if (res[i].New_Adtaarih != null) {
                    var ad = IntoIt.Global.convertRestDateToDateTime(res[i].New_Adtaarih);
                    var from_me = reverse(me, true);
                    var from_ad = reverse(ad, true);
                    driverName = res[i].new_teudatzeut;


                    var taarihavira = Xrm.Page.getAttribute('new_taarihavira');
                    if (taarihavira.getValue() > from_me && taarihavira.getValue() < from_ad) {
                        yeshhashala = 1;
                        break;
                    }
                }
                else {
                    var from_me = reverse(me, true);
                    var taarihavira = Xrm.Page.getAttribute('new_taarihavira');
                    driverName = res[i].new_teudatzeut;

                    if (taarihavira.getValue() > from_me) {
                        yeshhashala = 1;
                        break;
                    }
                }
            }
        }

        if (yeshhashala == 1) {
            var res2 = IntoIt.Global.retrieve("Account", driverName.Id, "Name, AccountId,New_ShemPrati, New_ShemMishpaha");
            if (res2 != null) {
                IntoIt.Page.setLookup("new_naagbeethaavira", driverName.Id, res2.Name, driverName.LogicalName);
                var shemp = (res2.New_ShemPrati) ? res2.New_ShemPrati : "";
                var shemm = (res2.New_ShemMishpaha) ? res2.New_ShemMishpaha : "";
                Xrm.Page.getAttribute("new_teudatzehut").setValue(shemp + " " + shemm);
            }
            else {
                alert("Cannot insert correct driver name!");
            }
        }

        ////chek who was the driver in the ***hatima*** in the time of the avira
        var res3 = IntoIt.Global.retrieveMultiple("New_Hatima", "New_MeTaarih,New_AdTaarih,new_hatima,new_teudatzehut,New_ShemPrati", "new_hatima/Id eq (guid'" + car.id + "')");

        if (res3 != null) {
            for (i = 0; i < res3.length; i++) {
                var me = IntoIt.Global.convertRestDateToDateTime(res3[i].New_MeTaarih);

                if (res3[i].New_AdTaarih != null) {
                    var ad = IntoIt.Global.convertRestDateToDateTime(res3[i].New_AdTaarih);
                    var from_me = reverse(me, true);
                    var from_ad = reverse(ad, true);
                    driverName = res3[i].new_teudatzehut;

                    var taarihavira = Xrm.Page.getAttribute('new_taarihavira');
                    if (taarihavira.getValue() > from_me && taarihavira.getValue() < from_ad) {
                        break;
                    }
                }
                else {
                    var from_me = reverse(me, true);
                    var taarihavira = Xrm.Page.getAttribute('new_taarihavira');
                    driverName = res3[i].new_teudatzehut;

                    if (taarihavira.getValue() > from_me) {
                        break;
                    }
                }
            }
        }

        var res4 = IntoIt.Global.retrieve("Account", driverName.Id, "Name, AccountId,New_ShemPrati, New_ShemMishpaha");
        if (res4 != null) {
            if (yeshhashala == 0) {
                IntoIt.Page.setLookup("new_naagbeethaavira", driverName.Id, res4.Name, driverName.LogicalName);
                var shemp = (res4.New_ShemPrati) ? res4.New_ShemPrati : "";
                var shemm = (res4.New_ShemMishpaha) ? res4.New_ShemMishpaha : "";
                Xrm.Page.getAttribute("new_teudatzehut").setValue(shemp + " " + shemm);
            }
        }
        else {
            alert("Cannot insert correct driver name!");
        }
    }
}

function new_naagbeethaavira_onchange() {
    if (Xrm.Page.getAttribute("new_naagbeethaavira") != null) {
        try {
            var driver = Xrm.Page.getAttribute("new_naagbeethaavira").getValue()[0];
            var res = IntoIt.Global.retrieve("Account", driver.id, "New_ShemPrati, New_ShemMishpaha");

            if (res != null) {
                var shemp = (res.New_ShemPrati) ? res.New_ShemPrati : "";
                var shemm = (res.New_ShemMishpaha) ? res.New_ShemMishpaha : "";
                Xrm.Page.getAttribute("new_teudatzehut").setValue(shemp + " " + shemm);
            }
            //if no service detail record exist, display new service detail form 
            else {
                alert("Cannot find correct driver id!");

            }
        }
        catch (e) { }
    }
}