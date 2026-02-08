/// <reference path="new_intoit.global.js" />
/// <reference path="msxrmtools.xrm.page.2016.js" />
var keepStatus = "-1";
var keepArray = "-1";
var keepDeactivation = "-1";

function Form_onload() {
    ashalaStatus = false;//true = bashala

    //*******Hashala closing**********\\
    getOpenHashalaAndUpdateIt = function (closeDate, km) {
        try {
            var Id = Xrm.Page.data.entity.getId();
            var res = IntoIt.Global.retrieveMultiple("New_Hashala", "New_HashalaId", "new_rehev1/Id eq (guid'" + Id + "') and New_StatusHashala eq 1");
            if (res == null || res.length == 0) {
                return;
            }
            else {
                for (i = 0; i < res.length; i++) {
                    try {
                        var entity = {};
                        entity.New_ad_kilometraj = parseFloat(km).toFixed(2);
                        entity.New_Adtaarih = closeDate;
                        IntoIt.Global.update(res[i].New_HashalaId, entity, "New_Hashala")
                    }
                    catch (e) { }
                }  //end for
            } //end else   parse result
        }  //end try
        catch (e) { }
    }
    //***end Hashala closing********\\

    //********Hatima closing**********\\
    getOpenHatimaAndUpdateIt = function (parentCarId, km, closeDate) {
        try {
            var res = IntoIt.Global.retrieveMultiple("New_Hatima", "New_HatimaId", "new_hatima/Id eq (guid'" + parentCarId + "') and New_StatusHatima eq 0");
            var msg = "";
            if (res == null || res.length == 0) {
                msg = "No contacts were found in " + searchCity + ".";
                alert(msg);
                return;
            }
            else {
                for (i = 0; i < res.length; i++) {
                    try {
                        var entity = {};
                        entity.New_KilometrajBehahzara = km;
                        entity.New_AdTaarih = closeDate;
                        IntoIt.Global.update(res[i].New_HatimaId, entity, "New_Hatima");
                    }
                    catch (e) { alert("fail in update   " + msg); }
                }  //end for
            } //end else   parse result
        }  //end try
        catch (e) { }
    }

    OpenSelectedSection = function (tabIndex, sectionIndex, displayType) {
        var visible = (displayType == "none") ? false : true;
        IntoIt.Page.setVisibleSection("tab" + tabIndex, sectionIndex, visible)
    }

    CloseOpenAllSectionInTab = function (tabIndex, displayType) {
        var visible = (displayType == "none") ? false : true;
        var sections = Xrm.Page.ui.tabs.get(tabIndex).sections.forEach(function (section, sectionIndex) {
            section.setVisible(visible);
        });
        //IntoIt.Page.setVisibleTab("tab" + tabIndex, visible)
    }

    //crownText = function () {
    //    var stringBuilder = "רכב" + " ";
    //    var startNode = document.getElementById("crmMenuBar");
    //    var fullName = startNode.nextSibling.firstChild.firstChild.firstChild.nextSibling.firstChild;

    //    if (crmForm.all.new_name.DataValue != null) {
    //        var carNumber = crmForm.all.new_name.DataValue;
    //        stringBuilder += (carNumber);
    //    }

    //    if (crmForm.all.new_shemprati.DataValue != null) {
    //        stringBuilder += (", " + crmForm.all.new_shemprati.DataValue);
    //    }

    //    if (crmForm.all.new_shemmishpaha.DataValue != null) {
    //        stringBuilder += (" " + crmForm.all.new_shemmishpaha.DataValue);
    //    }

    //    if (crmForm.all.new_yatzran.DataValue != null) {
    //        stringBuilder += (", " + crmForm.all.new_yatzran.DataValue);

    //    }

    //    if (crmForm.all.new_degemrehev.DataValue != null) {
    //        var model = crmForm.all.new_degemrehev.DataValue[0];
    //        stringBuilder += (", " + model.name);
    //    }

    //    fullName.innerText = stringBuilder;
    //    fullName.style.display = "none";
    //    fullName.style.display = "";

    //}


    //checkAshala = function () {
    //    var Id = Xrm.Page.data.entity.getId();
    //    var res = IntoIt.Global.retrieveMultiple("New_Hashala", "New_Adtaarih", "new_rehev1/Id eq (guid'" + Id + "') and New_StatusHashala eq 1");
    //    if (res && res.length > 0) {
    //        var _rightAshala = document.getElementById("nav_new_new_kartisrehev_new_hashala");
    //        _rightAshala.style.backgroundColor = "red";
    //        var newText = _rightAshala.firstChild.nextSibling;
    //        newText.innerText = "  רכב בהשאלה  ";
    //        newText.style.display = "none";
    //        newText.style.display = "";

    //        //change ashalaStatus
    //        ashalaStatus = true;

    //        // take care "newAshala menu Button"
    //        var ashala = document.getElementById("nav_new_new_kartisrehev_new_hashala");

    //        // take care "newHatima menu Button"
    //        var hatima = document.getElementById("nav_new_new_kartisrehev_new_hatima");

    //        ashala.onclick = function () {

    //            loadArea('new_new_kartisrehev_new_hashala');

    //            menuEdit = function () {
    //                Instance.Iframe = document.getElementById("new_new_kartisrehev_new_hashalaFrame");

    //                var doc = Instance.Iframe.contentWindow.document;

    //                //try html  mapping
    //                var newAshalaButton = doc.getElementById("mnuBar1");

    //                //newAshalaButton.rows[0].cells[0].style.display = 'none';
    //                newAshalaButton.rows[0].cells[0].firstChild.childNodes[0].style.display = 'none';
    //                newAshalaButton.rows[0].cells[0].firstChild.childNodes[1].style.display = 'none';
    //                newAshalaButton.rows[0].cells[0].firstChild.childNodes[7].style.display = 'none';

    //            } //menuEdit

    //            setTimeout("menuEdit()", 2000);

    //        }

    //        hatima.onclick = function () {

    //            loadArea('new_new_kartisrehev_new_hatima');

    //            menuHatimaEdit = function () {
    //                Instance.Iframe = document.getElementById("new_new_kartisrehev_new_hatimaFrame");
    //                var doc = Instance.Iframe.contentWindow.document;

    //                //try html  mapping
    //                var newHatimaButton = doc.getElementById("mnuBar1");

    //                //newAshalaButton.rows[0].cells[0].style.display = 'none';
    //                newHatimaButton.rows[0].cells[0].firstChild.childNodes[0].style.display = 'none';
    //                newHatimaButton.rows[0].cells[0].firstChild.childNodes[1].style.display = 'none';
    //                newHatimaButton.rows[0].cells[0].firstChild.childNodes[8].style.display = 'none';

    //            } //menuEdit

    //            setTimeout("menuHatimaEdit()", 2000);

    //        }

    //    } //if(entityNode )

    //    else ashalaStatus = false;
    //}

    //_MBlocAddRelatedToNonForm1000510000GUID - new ashala button
    //_MBtoplocAssocOneToMany10005newnewkartisrehevnewhashala - add existing ashala
    //_MBdoActioncrmGrid10005delete - delete ashala
    //nav_new_new_kartisrehev_new_hashala - ashala button in  left navBar

    FocusAndUnfocus = function (reqLevel, reqFieldName) {
        var fieldArray = reqFieldName.split(",");
        for (var i = 0; i < fieldArray.length; i++) {
            IntoIt.Page.setRequiredLevel(fieldArray[i], reqLevel)
        }
    }

    bdikot = function (sectionN, fieldName) {
        var field = Xrm.Page.getAttribute(fieldName);
        var tabN = 3;
        if (field.getValue() == true) {
            var displayType = 'block';
            OpenSelectedSection(tabN, sectionN, displayType);
        }
        else {
            var displayType = 'none';
            OpenSelectedSection(tabN, sectionN, displayType);
        }
    }

    FocusAndUnfocus = function (reqFieldName) {
        engine = function (str, s) {
            var fieldArray = str.split(",");
            for (var i = 0; i < fieldArray.length; i++) {
                IntoIt.Page.setRequiredLevel(fieldArray[i], s);
            }  // end for
        }   //end engine

        if (keepArray == '-1') {
            engine(reqFieldName, "required");
            keepArray = reqFieldName;
        } // end if
        else {

            engine(keepArray, "none");
            engine(reqFieldName, "required");
            keepArray = reqFieldName;
        }  // end else
    } // end FocusAndUnfocus


    dateSumm = function (fld, mnth) {
        var xDate = new Date();
        xDate = Xrm.Page.getAttribute(fld).getValue();
        var monthPlus = parseInt(mnth);
        var currenrMonth = xDate.getMonth();
        xDate.setMonth(currenrMonth + monthPlus);
        return xDate;
    }

    summKilometrs = function () {
        Xrm.Page.getAttribute("new_etrat_mehsat_km").setValue(Xrm.Page.getAttribute("new_mihsat_km").getValue() - Xrm.Page.getAttribute("new_kilometers").getValue());
    }

    if (Xrm.Page.ui.getFormType() != 1) {
        CloseOpenAllSectionInTab(2, "none");
        Xrm.Page.getAttribute("new_degemrehev").fireOnChange();
        Xrm.Page.getAttribute("new_tipultkufati").fireOnChange();
        Xrm.Page.getAttribute("new_bdikatkufatit").fireOnChange();
        Xrm.Page.getAttribute("new_bdikatmehandes").fireOnChange();
        Xrm.Page.getAttribute("new_bdikatkiyul2").fireOnChange();

        if (Xrm.Page.getAttribute("new_status").getText() != "") {

            var sectionId = Xrm.Page.getAttribute("new_status").getValue();
            keepStatus = sectionId;
            OpenSelectedSection(2, sectionId - 1, "block");
        }
        //crownText();
        //checkAshala();
    }


    //next fields updates by webservices or fetch

    IntoIt.Page.setDisabledField("new_teudatzehut1", true);
    IntoIt.Page.setDisabledField("new_shemprati", true);
    IntoIt.Page.setDisabledField("new_shemmishpaha", true);
    IntoIt.Page.setDisabledField("new_misparoved", true);
    IntoIt.Page.setDisabledField("new_kilometraj_behatima", true);
    IntoIt.Page.setDisabledField("new_hevra", true);
    IntoIt.Page.setDisabledField("new_mahlaka", true);
    IntoIt.Page.setDisabledField("new_taarihhidushrishayon", true);
    IntoIt.Page.setDisabledField("new_costcenter", true);
    IntoIt.Page.setDisabledField("new_makomavoda", true);
    IntoIt.Page.setDisabledField("new_yatzran", true);
    IntoIt.Page.setDisabledField("new_nefahmanoa2", true);
    IntoIt.Page.setDisabledField("new_kvutza1", true);
    IntoIt.Page.setDisabledField("new_mirvah_tipulim_bekilometrim", true);
    IntoIt.Page.setDisabledField("new_mirvahtipulimbehodashim", true);
    IntoIt.Page.setDisabledField("new_bdikatblamim", true);
    checkAshala();
}
function checkAshala() {
    var Id = Xrm.Page.data.entity.getId();
    var res = IntoIt.Global.retrieveMultiple("New_Hashala", "New_Adtaarih", "new_rehev1/Id eq (guid'" + Id + "') and New_StatusHashala eq true");
    if (res && res.length > 0) {
        Xrm.Page.ui.setFormNotification(" רכב בהשאלה", "WARNING")
    }

}

function Form_onsave() {

    // Xrm.Page.getAttribute("new_status").setValue(false);
    if (Xrm.Page.ui.getFormType() != 1 && Xrm.Page.getAttribute("new_status").getText() != "" && keepStatus != '-1') {
        var status = parseInt(keepStatus);
        var sectionId = Xrm.Page.getAttribute("new_status").getValue();

        if (keepDeactivation == '-1') {

            if (sectionId && status != sectionId) {
                if (confirm('?הנך עומד לשנות את סטטוס הרכב, האם להמשיך')) {
                    OpenSelectedSection(2, sectionId - 1, "block");
                }
                else {
                    OpenSelectedSection(2, status - 1, "block");
                    Xrm.Page.getAttribute("new_status").setValue(status)
                } //end 'else' of 'confirm'
            } //end if status
        }   // end if deactivation
    }   //end if form type

    //form deactivate for total loss, sell, remove car cases;remove driver from car; call web to close hatimot
    if (Xrm.Page.getAttribute("new_status").getValue() != null) {
        var specialStatus = Xrm.Page.getAttribute("new_status").getValue();
    }

    if (((specialStatus == 3) || (specialStatus == 4) || (specialStatus == 5) || (specialStatus == 6)) && (keepDeactivation == '-1')) {
        Xrm.Page.getAttribute("new_teudatzehut1").setValue(null);
        Xrm.Page.getAttribute("new_shemprati").setValue(null);
        Xrm.Page.getAttribute("new_shemmishpaha").setValue(null);
        Xrm.Page.getAttribute("new_misparoved").setValue(null);
        Xrm.Page.getAttribute("new_hevra").setValue(null);
        Xrm.Page.getAttribute("new_mahlaka").setValue(null);
        Xrm.Page.getAttribute("new_makomavoda").setValue(null);
        Xrm.Page.getAttribute("new_taarihhidushrishayon").setValue(null);
        Xrm.Page.getAttribute("new_costcenter").setValue(null);

        //var driverId = "00000000-0000-0000-0000-000000000000";
        var parentCarId = Xrm.Page.data.entity.getId();
        var entityName = 'rehev';

        if (Xrm.Page.getAttribute("new_kilometers").getValue() != null) {
            var km = Xrm.Page.getAttribute("new_kilometers").getValue();
        }
        else {
            var km = "0";
        }

        switch (specialStatus) {

            case 3:
                {
                    var closeDate = Xrm.Page.getAttribute("new_taarihhahzara").getValue();
                    Xrm.Page.getAttribute("new_inactive").setValue(true);
                } break;
            case 4:
                {
                    var closeDate = Xrm.Page.getAttribute("new_taarihmehira").getValue();
                    Xrm.Page.getAttribute("new_inactive").setValue(true);
                } break;
            case 5:
                {
                    var closeDate = Xrm.Page.getAttribute("new_taarihteuna").getValue();
                    Xrm.Page.getAttribute("new_inactive").setValue(true);
                } break;
            case 6:
                {
                    var closeDate = Xrm.Page.getAttribute("new_taarihgniva").getValue();
                    Xrm.Page.getAttribute("new_inactive").setValue(true);
                } break;

            default: Xrm.Page.getAttribute("new_inactive").setValue(false); break;
        }

        getOpenHatimaAndUpdateIt(parentCarId, km, closeDate);
        getOpenHashalaAndUpdateIt(closeDate, km);
        //checkAshala();
        //crownText();
    }

    Xrm.Page.getAttribute("new_teudatzehut1").setSubmitMode("always");
    Xrm.Page.getAttribute("new_shemprati").setSubmitMode("always");
    Xrm.Page.getAttribute("new_shemmishpaha").setSubmitMode("always");
    Xrm.Page.getAttribute("new_misparoved").setSubmitMode("always");
    Xrm.Page.getAttribute("new_kilometraj_behatima").setSubmitMode("always");
    Xrm.Page.getAttribute("new_hevra").setSubmitMode("always");
    Xrm.Page.getAttribute("new_mahlaka").setSubmitMode("always");
    Xrm.Page.getAttribute("new_taarihhidushrishayon").setSubmitMode("always");
    Xrm.Page.getAttribute("new_costcenter").setSubmitMode("always");
    Xrm.Page.getAttribute("new_makomavoda").setSubmitMode("always");
    Xrm.Page.getAttribute("new_yatzran").setSubmitMode("always");
    Xrm.Page.getAttribute("new_shnaton").setSubmitMode("always");
    Xrm.Page.getAttribute("new_nefahmanoa2").setSubmitMode("always");
    Xrm.Page.getAttribute("new_kvutza1").setSubmitMode("always");
    Xrm.Page.getAttribute("new_mirvah_tipulim_bekilometrim").setSubmitMode("always");
    Xrm.Page.getAttribute("new_mirvahtipulimbehodashim").setSubmitMode("always");
    Xrm.Page.getAttribute("new_bdikatblamim").setSubmitMode("always");
}

function new_name_onchange() {
    //crownText();
}
function new_status_onchange() {

    CloseOpenAllSectionInTab(2, "none");

    if (Xrm.Page.getAttribute("new_status").getText() != "") {
        var sectionId = Xrm.Page.getAttribute("new_status").getValue();
        OpenSelectedSection(2, sectionId - 1, "block");
        Xrm.Page.ui.tabs.get(2).setFocus();
        //crmForm.all.tab2Tab.click();
    }

    switch (Xrm.Page.getAttribute("new_status").getValue()) {
        case '1':
            FocusAndUnfocus("new_statusmishni,new_taarihhaskara,new_taarihsiyumhaskara,new_tkufatshirutbehodashim");
            break;
        case '2':
            FocusAndUnfocus("new_statusmishnipail,new_taarihrahisha,new_alutrahisha");
            break;
        case '3':
            FocusAndUnfocus("new_statusmishnihahzaratrehev,new_taarihhahzara");
            break;
        case '4':
            FocusAndUnfocus("new_statusmishnimehiratrehev,new_taarihmehira");
            break;
        case '5':
            FocusAndUnfocus("new_statusmishnitotallos,new_taarihteuna");
            break;
        case '6':
            FocusAndUnfocus("new_statusmishnignivatrehev,new_taarihgniva");
            break;
    }
}
function new_degemrehev_onchange() {
    //crownText();
    if (Xrm.Page.getAttribute("new_degemrehev").getValue() != null) {
        var model = Xrm.Page.getAttribute("new_degemrehev").getValue()[0].id;
        var cols = "new_yatzran, New_NefahManoa, New_KvutzatShoviShimush, New_kilometers, New_month, New_maakavbdikatblamim1, New_Shnaton";
        var res = IntoIt.Global.retrieve("New_Dgamim", model, cols);

        if (res) {
            if (res.New_NefahManoa != null)
                Xrm.Page.getAttribute("new_nefahmanoa2").setValue(res.New_NefahManoa);

            if (res.New_KvutzatShoviShimush != null)
                Xrm.Page.getAttribute("new_kvutza1").setValue(res.New_KvutzatShoviShimush);

            if (res.New_kilometers != null)
                Xrm.Page.getAttribute("new_mirvah_tipulim_bekilometrim").setValue(res.New_kilometers);

            if (res.New_month != null)
                Xrm.Page.getAttribute("new_mirvahtipulimbehodashim").setValue(res.New_month);

            if (res.New_maakavbdikatblamim1 != null) {

                //logic field transformations
                if (res.New_maakavbdikatblamim1 == false) {
                    IntoIt.Page.setDisabledField("new_bdikatblamim", false);
                    Xrm.Page.getAttribute("new_bdikatblamim").setValue(false);
                }
                else {
                    IntoIt.Page.setDisabledField("new_bdikatblamim", false);
                    Xrm.Page.getAttribute("new_bdikatblamim").setValue(false);
                }// ==0
            }
            else {
                IntoIt.Page.setDisabledField("new_bdikatblamim", false);
                Xrm.Page.getAttribute("new_bdikatblamim").setValue(false);
            }

            Xrm.Page.getAttribute("new_taarihbdikatblamimahrona").fireOnChange();
            Xrm.Page.getAttribute("new_kilometraj_hanohehi").fireOnChange();
            Xrm.Page.getAttribute("new_taarihbdikaahrona").fireOnChange();
            Xrm.Page.getAttribute("new_bdikatblamim").fireOnChange();
            IntoIt.Page.setDisabledField("new_bdikatblamim", true);

            if (res.new_yatzran != null)
                Xrm.Page.getAttribute("new_yatzran").setValue(res.new_yatzran.Name);
        }
    }
}
function new_yatzran_onchange() {

}

function new_mihsat_km_onchange() {
    Xrm.Page.getAttribute("new_etrat_mehsat_km").fireOnChange();
}

function new_kilometers_onchange() {
    Xrm.Page.getAttribute("new_etrat_mehsat_km").fireOnChange();
}

function new_etrat_mehsat_km_onchange() {
    if (Xrm.Page.getAttribute("new_kilometers").getValue() != null &&
        Xrm.Page.getAttribute("new_mihsat_km").getValue() != null) {
        summKilometrs();
    }
}
function new_teudatzehut1_onchange() {
    alert('1');
    if (Xrm.Page.getAttribute("new_teudatzehut1").getValue() != null) {

        var driver = Xrm.Page.getAttribute("new_teudatzehut1").getValue();
        if (driver) {
            var cols = "Name, AccountId, New_Shemrati, New_ShemMishpaha";
            var res = IntoIt.Global.retrieve("Account", driver[0].id, cols);

            if (res) {
                Xrm.Page.getAttribute("new_shemprati").setValue(res.New_Shemrati)
                Xrm.Page.getAttribute("new_shemmishpaha").setValue(res.New_ShemMishpaha)
            }
            else {
                alert("Insert correct driver id!");
            }
        }

    }
    //crownText();
}
function new_shemprati_onchange() {
    Xrm.Page.getAttribute("new_teudatzehut1").fireOnChange();
}
function new_shemmishpaha_onchange() {
    Xrm.Page.getAttribute("new_teudatzehut1").fireOnChange();
}
function new_ahuzmaammukar_onchange() {
    if (Xrm.Page.getAttribute("new_ahuzmaammukar").getValue() != null) {
        var ahuzNameId = Xrm.Page.getAttribute("new_ahuzmaammukar").getValue()[0].id;
        try {
            var res = IntoIt.Global.retrieveMultiple("New_ahuzeymaammukar", "New_name", "new_ahuzmaammukar/Id eq (guid'" + ahuzNameId + "') and New_statusahuzmaam eq false");

            if (res == null) {
                Xrm.Page.getAttribute("new_ahuzmaam").setValue(0)
            }
            else {
                var ahuzValue = res[0].New_name;
                Xrm.Page.getAttribute("new_ahuzmaam").setValue(parseFloat(ahuzValue))
            } //end else   parse result
        } //end try
        catch (e) {
            Xrm.Page.getAttribute("new_ahuzmaam").setValue(0)
        }
    }
}

function new_taarihsiyumhaskara_onchange() {
    Xrm.Page.getAttribute("new_taarihhaskara").fireOnChange();
}

function new_taarihhaskara_onchange() {
    if (Xrm.Page.getAttribute("new_tkufat_shirut_behodashim").getValue() != null && Xrm.Page.getAttribute("new_taarihhaskara").getValue() != null) {
        var mnth = parseInt(Xrm.Page.getAttribute("new_tkufat_shirut_behodashim").getValue());
        Xrm.Page.getAttribute("new_taarihsiyumhaskara").setValue(dateSumm('new_taarihhaskara', mnth))
    }
}

function new_tkufat_shirut_behodashim_onchange() {
    Xrm.Page.getAttribute("new_taarihhaskara").fireOnChange();
}

function new_tipultkufati_onchange() {
    bdikot(1, 'new_tipultkufati');
}

function new_bdikatblamim_onchange() {
    bdikot(5, 'new_bdikatblamim');
    Xrm.Page.getAttribute("new_taarihbdikatblamimahrona").fireOnChange();
    Xrm.Page.getAttribute("new_kilometraj_hanohehi").fireOnChange();
}

function new_bdikatkufatit_onchange() {
    bdikot(2, 'new_bdikatkufatit');
}

function new_bdikatkiyul2_onchange() {
    bdikot(4, 'new_bdikatkiyul2');
}

function new_bdikatmehandes_onchange() {
    bdikot(3, 'new_bdikatmehandes');
}

function new_kilometraj_hanohehi_onchange() {
    if (Xrm.Page.getAttribute("new_kilometraj_hanohehi").getValue() != null && Xrm.Page.getAttribute("new_mirvah_tipulim_bekilometrim").getValue() != null) {
        var notStr = Xrm.Page.getAttribute("new_kilometraj_hanohehi").getValue() + Xrm.Page.getAttribute("new_mirvah_tipulim_bekilometrim").getValue();
        Xrm.Page.getAttribute("new_kilometraj_betipul_haba").setValue(notStr)
    }
}

function new_taarihbdikaahrona_onchange() {
    if (Xrm.Page.getAttribute("new_mirvahtipulimbehodashim").getValue() != null && Xrm.Page.getAttribute("new_taarihbdikaahrona").getValue() != null) {
        Xrm.Page.getAttribute("new_taarihbdikahabaa").setValue(dateSumm('new_taarihbdikaahrona', Xrm.Page.getAttribute("new_mirvahtipulimbehodashim").getValue()));
    }
}

function new_mirvah_tipulim_bekilometrim_onchange() {

    Xrm.Page.getAttribute("new_kilometraj_hanohehi").fireOnChange();
}

function new_mirvahtipulimbehodashim_onchange() {

    Xrm.Page.getAttribute("new_taarihbdikaahrona").fireOnChange();
}

function new_kilometraj_betipul_haba_onchange() {
    Xrm.Page.getAttribute("new_kilometraj_hanohehi").fireOnChange();
}

function new_taarihbdikahabaa_onchange() {

    Xrm.Page.getAttribute("new_taarihbdikaahrona").fireOnChange();
}

function new_hefresh_km_letipul_onchange() {

}

function new_taarihbdikatkufatit_onchange() {
    if (Xrm.Page.getAttribute("new_tvahbehodashim").getText() != null && Xrm.Page.getAttribute("new_taarihbdikatkufatit").getValue() != null) {
        var mnth = parseInt(Xrm.Page.getAttribute("new_tvahbehodashim").getText());
        Xrm.Page.getAttribute("new_taarihbdikatkuftithabaa").setValue(dateSumm('new_taarihbdikatkufatit', mnth));
    }
}

function new_tvahbehodashim_onchange() {
    Xrm.Page.getAttribute("new_taarihbdikatkufatit").fireOnChange();
}

function new_taarihbdikatkuftithabaa_onchange() {
    Xrm.Page.getAttribute("new_taarihbdikatkufatit").fireOnChange();
}

function new_taarihtokefbdikatmehandes_onchange() {
    if (Xrm.Page.getAttribute("new_mirvahbdikotmehandesbehodashim").getText() != "" && Xrm.Page.getAttribute("new_taarihtokefbdikatmehandes").getValue() != null) {
        var mnth = parseInt(Xrm.Page.getAttribute("new_mirvahbdikotmehandesbehodashim").getText());
        Xrm.Page.getAttribute("new_taarihbdikatmehandeshabaa").setValue(dateSumm('new_taarihtokefbdikatmehandes', mnth));
    }
}

function new_taarihbdikatmehandeshabaa_onchange() {
    Xrm.Page.getAttribute("new_taarihtokefbdikatmehandes").fireOnChange();
}

function new_mirvahbdikotmehandesbehodashim_onchange() {
    Xrm.Page.getAttribute("new_taarihtokefbdikatmehandes").fireOnChange();
}

function new_taarihbdikatkiyulahrona_onchange() {
    if (Xrm.Page.getAttribute("new_mirvahbdikotkiyulbahodshim").getText() != "" && Xrm.Page.getAttribute("new_taarihbdikatkiyulahrona").getValue() != null) {
        var mnth = parseInt(Xrm.Page.getAttribute("new_mirvahbdikotkiyulbahodshim").getText());
        Xrm.Page.getAttribute("new_taarihbdikatkiyul").setValue(dateSumm('new_taarihbdikatkiyulahrona', mnth));
    }
}

function new_mirvahbdikotkiyulbahodshim_onchange() {
    Xrm.Page.getAttribute("new_taarihbdikatkiyulahrona").fireOnChange();
}

function new_taarihbdikatkiyul_onchange() {

    Xrm.Page.getAttribute("new_taarihbdikatkiyulahrona").fireOnChange();
}
function new_taarihbdikatblamimahrona_onchange() {
    if (Xrm.Page.getAttribute("new_mirvahbdikotblamimbehodashim").getText() != null && Xrm.Page.getAttribute("new_mirvahbdikotblamimbehodashim").getText() != "" && Xrm.Page.getAttribute("new_taarihbdikatblamimahrona").getValue() != null) {
        var mnth = parseInt(Xrm.Page.getAttribute("new_mirvahbdikotblamimbehodashim").getText());
        Xrm.Page.getAttribute("new_taarihbdikatblamimhabaa").setValue(dateSumm('new_taarihbdikatblamimahrona', mnth));
    }
}

function new_mirvahbdikotblamimbehodashim_onchange() {
    Xrm.Page.getAttribute("new_taarihbdikatblamimahrona").fireOnChange();
}

function new_taarihbdikatblamimhabaa_onchange() {
    Xrm.Page.getAttribute("new_taarihbdikatblamimahrona").fireOnChange();
}