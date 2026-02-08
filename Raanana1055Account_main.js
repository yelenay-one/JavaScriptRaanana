
function Form_onload() {
    Xrm.Page.getControl("new_firm").setVisible(false);
    Xrm.Page.getControl("new_department").setVisible(false);
    Xrm.Page.getControl("new_makomavodatxt").setVisible(false);
    //סב גריד של חתומות , נעשה בטופס 
    Xrm.Page.getControl("new_benmishpaha").setDisabled(true);


    if (Xrm.Page.ui.getFormType() != 1 && Xrm.Page.ui.getFormType() != 5) {
        setTimeout(function () {
            crownText();
        }, 2000);
    }
    attachEvents();
    new_zakay_onchange();
}

function attachEvents() {
    Xrm.Page.getAttribute("new_zakay").addOnChange(new_zakay_onchange);
    Xrm.Page.getAttribute("name").addOnChange(name_onchange);
    Xrm.Page.getAttribute("new_shemprati").addOnChange(new_shemprati_onchange);
    Xrm.Page.getAttribute("new_shemmishpaha").addOnChange(new_shemmishpaha_onchange);
    Xrm.Page.getAttribute("parentaccountid").addOnChange(parentaccountid_onchange);
}


function Form_onsave(context) {
    var new_hevraid = Xrm.Page.getAttribute("new_hevraid").getValue();
    if (new_hevraid) {
        Xrm.Page.getAttribute("new_firm").setValue(new_hevraid[0].name);
    } else
        Xrm.Page.getAttribute("new_firm").setValue();

    var new_mahlakaid = Xrm.Page.getAttribute("new_mahlakaid").getValue();
    if (new_mahlakaid) {
        Xrm.Page.getAttribute("new_department").setValue(new_mahlakaid[0].name);
    } else
        Xrm.Page.getAttribute("new_department").setValue();

    var new_makomavodaid = Xrm.Page.getAttribute("new_makomavodaid").getValue();
    if (new_makomavodaid) {
        Xrm.Page.getAttribute("new_makomavodatxt").setValue(new_makomavodaid[0].name);
    } else
        Xrm.Page.getAttribute("new_makomavodatxt").setValue();

    var name = Xrm.Page.getAttribute("name").getValue();
    if (tzValidator(name)) {
        if (Xrm.Page.ui.getFormType() != 1) {
            var driverId = Xrm.Page.data.entity.getId();
            getCarAndUpdateIt(driverId);
        }
    }
    else {
        context.getEventArgs().preventDefault();
        alert("Teudat zeud not valid.");
    }
}

function setTitle(txt) {
    try {
        var formTitle = window.top.document.getElementById('FormTitle') != null ? window.top.document.getElementById('FormTitle') : document.getElementById('FormTitle');
        if (formTitle == null) {
            formTitle = window.top.document.getElementById('contentIFrame0') != null ? window.top.document.getElementById('contentIFrame0').contentWindow.document.getElementById('FormTitle') : formTitle;
        }
        if (formTitle != null) {
            formTitle.getElementsByTagName("h1")[0].innerHTML = txt;
            formTitle.getElementsByTagName("h1")[0].innerText = txt;
            formTitle.getElementsByTagName("h1")[0].textContent = txt;
        }



    } catch (e) {
        console.log(e);
    }
}

function name_onchange() {
    crownText();
}
function new_shemprati_onchange() {
    crownText();
}

function new_shemmishpaha_onchange() {
    crownText();
}

function parentaccountid_onchange() {
    var parentaccountid = Xrm.Page.getAttribute("parentaccountid").getValue();
    if (parentaccountid != null) {
        Xrm.Page.getAttribute("new_benmishpaha").setValue(true);

    }
    else {
        Xrm.Page.getAttribute("new_benmishpaha").setValue(false);
    }
}
function new_zakay_onchange() {
    var new_zakay = Xrm.Page.getAttribute("new_zakay").getValue();
    if (new_zakay) {
        Xrm.Page.getControl("new_metaarih").setVisible(true);
        Xrm.Page.getAttribute("new_metaarih").setRequiredLevel("required");
    }
    else {
        Xrm.Page.getControl("new_metaarih").setVisible(false);
        Xrm.Page.getAttribute("new_metaarih").setRequiredLevel("none");

    }
}


function tzValidator(id) {

    var iIDLength = id.length;
    var iID = id;

    if (iIDLength < 9) {
        for (i = 0; i < 9 - iIDLength; i++) {
            iID = "0" + iID;
        }
        iIDLength = 9;
    }

    var iCount = 0,
        iCurrent,
        iTemp;

    for (i = 2; i < iIDLength + 2; i++) {
        iTemp = iID.substr(i - 2, 1) * 1;
        if (iTemp != 0) {
            iCurrent = ((i % 2) + 1) * iTemp;
            iCount += iCurrent > 9 ? 1 + iCurrent % 10 : iCurrent;
        }
    }
    return (iCount % 10 == 0)
}


function crownText() {

    var stringBuilder = "נהג" + " ";

    var name = Xrm.Page.getAttribute("name").getValue();
    if (name != null) {
        stringBuilder += name;
    }
    var new_shemprati = Xrm.Page.getAttribute("new_shemprati").getValue();
    if (new_shemprati != null) {
        stringBuilder += ", " + new_shemprati;
    }
    var new_shemmishpaha = Xrm.Page.getAttribute("new_shemmishpaha").getValue();
    if (new_shemmishpaha != null) {
        stringBuilder += " " + new_shemmishpaha;
    }
    setTitle(stringBuilder);
}

function getCarAndUpdateIt(driverId) {
    var new_kartisrehevs = IntoIt.Global.retrieveMultiple("New_KartisRehev", "New_KartisRehevId", "new_teudatzehut1/Id eq guid'" + driverId + "'");
    if (new_kartisrehevs && new_kartisrehevs.length > 0) {
        for (i = 0; i < new_kartisrehevs.length; i++) {
            var idValue = new_kartisrehevs[i].New_KartisRehevId;
            UpdateCar(idValue);
        }
    }
}

function UpdateCar(parentCarId) {
    var firm = Xrm.Page.getAttribute("new_firm").getValue();
    var department = Xrm.Page.getAttribute("new_department").getValue();
    var workPlace = Xrm.Page.getAttribute("new_makomavodatxt").getValue();
    var closeDate = Xrm.Page.getAttribute("new_betokefad").getValue();
    var timeStr = "";
    if (closeDate != null) {


        var yyyy = closeDate.getFullYear();
        var mm = closeDate.getMonth();

        mm = parseInt(mm) + 1;
        mm = mm.toString();

        var dd = closeDate.getDate();

        timeStr = dd + "/" + mm + "/" + yyyy;
    }
    var new_kartisrehev = new Object();
    new_kartisrehev.New_ShemPrati = Xrm.Page.getAttribute("new_shemprati").getValue();
    new_kartisrehev.New_ShemMishpaha = Xrm.Page.getAttribute("new_shemmishpaha").getValue();
    new_kartisrehev.New_MisparOved = Xrm.Page.getAttribute("new_misparoved").getValue();
    new_kartisrehev.New_Hevra = firm;
    new_kartisrehev.New_Mahlaka = department;
    new_kartisrehev.New_Taarihhidushrishayon = timeStr;
    new_kartisrehev.New_CostCenter = Xrm.Page.getAttribute("new_cc").getValue();
    new_kartisrehev.New_makomavoda = workPlace;
    IntoIt.Global.update(parentCarId, new_kartisrehev, "New_KartisRehev");

}


