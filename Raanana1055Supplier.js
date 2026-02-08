function setFieldReadOnlyBasedOnFormType(executionContext) {
    // Get the form context
    var formContext = executionContext.getFormContext();

    // Get the form type
    var formType = formContext.ui.getFormType();

    // Form types:
    // 1 = Create, 2 = Update, 3 = Read-Only, 4 = Disabled, 6 = Bulk Edit
    if (formType === 2) { // Update form
        // Set the field to read-only
        if (Xrm.Page.getAttribute("new_name").getValue() != null)//שם ספק
            formContext.getControl("new_name").setDisabled(true);
        if (Xrm.Page.getAttribute("new_engname").getValue() != null)
            formContext.getControl("new_engname").setDisabled(true);

    }
}