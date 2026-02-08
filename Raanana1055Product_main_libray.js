function Form_onload() { if (generateGuid = function () { var e, t; for (e = "", t = 0; t < 32; t++) 8 != t && 12 != t && 16 != t && 20 != t || (e += "-"), e += Math.floor(16 * Math.random()).toString(16).toUpperCase(); return e }, getGuid = function (e, t) { var a = null; try { var u = IntoIt.Global.retrieveMultiple(e, e + "Id", "Name eq '" + t + "'"); if (u && u.length > 0) return a = u[0][e + "Id"] } catch (e) { alert("You should create an" + t + " entity !") } return a }, 1 == Xrm.Page.ui.getFormType() || 5 == Xrm.Page.ui.getFormType()) { Xrm.Page.getAttribute("productnumber").setValue(generateGuid()); var e = getGuid("UoM", "יחידה"), t = getGuid("UoMSchedule", "יחידה"); null != t && IntoIt.Page.setLookup("defaultuomscheduleid", t, "יחידה", "uomschedule"), null != e && IntoIt.Page.setLookup("defaultuomid", e, "יחידה", "uom") } null == Xrm.Page.getAttribute("new_hotzaaodefet").getValue() && Xrm.Page.getAttribute("new_hotzaaodefet").setValue(!1), null == Xrm.Page.getAttribute("new_paturmaam").getValue() && Xrm.Page.getAttribute("new_paturmaam").setValue(!1), null == Xrm.Page.getAttribute("new_hotzaamukeret").getValue() && Xrm.Page.getAttribute("new_hotzaamukeret").setValue(!0) } function Form_onsave() { Xrm.Page.getAttribute("new_hotzaamukeret").setSubmitMode("always") }

function setFieldReadOnlyBasedOnFormType(executionContext) {
    // Get the form context
    var formContext = executionContext.getFormContext();

    // Get the form type
    var formType = formContext.ui.getFormType();
    // Form types:
    // 1 = Create, 2 = Update, 3 = Read-Only, 4 = Disabled, 6 = Bulk Edit
    if (formType === 2) { // Update form
        // Set the field to read-only
        if (Xrm.Page.getAttribute("name").getValue() != null)
            formContext.getControl("name").setDisabled(true);
        if (Xrm.Page.getAttribute("new_engname").getValue() != null)
            formContext.getControl("new_engname").setDisabled(true);

    }
}