function setFieldReadOnly(executionContext) {
    var formContext = executionContext.getFormContext();

    // קבל את מזהה המשתמש הנוכחי
    var userId = Xrm.Page.context.getUserId();

    // קבע מזהה של התפקיד שברצונך לבדוק
    var roleIdToCheck = "eb988704-2f78-f011-a975-6045bd8809d0"; //= "אישור לעדכן תאריכים בחתימה"  
    // קח את התפקידים של המשתמש
    var userRoles = Xrm.Page.context.getUserRoles();
    debugger;
    // בדוק אם התפקיד קיים
    var hasRole = userRoles.includes(roleIdToCheck);

    // אם למשתמש יש את התפקיד, הגדר את השדה לקריאה בלבד
    if (hasRole) {
        Xrm.Page.ui.controls.get("new_metaarih").setDisabled(false); // החלף בשם השדה
        Xrm.Page.ui.controls.get("new_adtaarih").setDisabled(false); // החלף בשם השדה
        // formContext.getAttribute("new_metaarih").setDisabled(false); // החלף בשם השדה
        // formContext.getAttribute("new_adtaarih").setDisabled(false); // החלף בשם השדה
    }
}
