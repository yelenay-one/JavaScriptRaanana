var CRM_FORM_TYPE_CREATE = 1, CRM_FORM_TYPE_UPDATE = 2, CRM_FORM_TYPE_READONLY = 3, CRM_FORM_TYPE_DISABLED = 4, CRM_FORM_TYPE_QUICK_CREATE = 5, CRM_FORM_TYPE_BULK_EDIT = 6, CRM_FORM_TYPE_READ_OPTIMIZED = 11, ODataEndpoint = "/api/data/v8.2/";
function loadIntoIt() {
    "undefined" == typeof IntoIt && (IntoIt = {

    }
    ), IntoIt.GlobalParameters = {
        userRolesNames: null, systemParams: null
    }
        , IntoIt.Global = {
            getOrgName: function () {
                return Xrm.Page.context.getOrgUniqueName()
            }
            , generalRetrieve: function (expression, callbackFunc, webResourceNameForErrorLog, functionNameForErrorLog) {
                var result = null, isAsync = !1;
                void 0 !== callbackFunc && null != callbackFunc && (isAsync = !0);
                var url = Xrm.Page.context.getClientUrl() + "/XRMServices/2011/OrganizationData.svc/" + expression;
                return $.ajax({
                    type: "GET", url: url, accepts: {
                        Accept: "application/json", "Content-Type": "application/json"
                    }
                    , dataType: "json", async: isAsync, success: function (e) {
                        void 0 != e.d && (void 0 != e.d.results ? e.d.results.length > 0 && (result = e.d.results) : result = e.d), isAsync && callbackFunc(result)
                    }
                    , error: function (response) {
                        void 0 != functionNameForErrorLog && null != functionNameForErrorLog || (functionNameForErrorLog = ""), functionNameForErrorLog += ".generalRetrieve";
                        try {
                            var res = eval("(" + response.responseText + ")");
                            IntoIt.Global.writeErrorMessage(webResourceNameForErrorLog, functionNameForErrorLog, res.error.message.value)
                        }
                        catch (e) {
                            IntoIt.Global.writeErrorMessage(webResourceNameForErrorLog, functionNameForErrorLog, e.message)
                        }

                    }

                }
                ), result
            }
            , retrieve: function (e, t, o, n, r, a) {
                var s = e + "Set(guid'" + t + "')";
                return null != o && "" != o && (s += "?$select=" + o), this.generalRetrieve(s, n, r, a)
            }
            , retrieveMultiple: function (e, t, o, n, r, a) {
                var s = e + "Set";
                return null != t && "" != t && (s += "?$select=" + t), null != o && "" != o && (s += null != t && "" != t ? "&$filter=" + o : "?$filter=" + o), this.generalRetrieve(s, n, r, a)
            }
            , create: function (e, t, o) {
                var n = !1, r = null;
                o && (n = !0);
                var a = window.JSON.stringify(t);
                if ($.ajax({
                    type: "POST", async: n, contentType: "application/json;
        charset=utf - 8", datatype: "json", url: Xrm.Page.context.getClientUrl() + "/XRMServices/2011 / OrganizationData.svc / " + e + "Set", data: a, beforeSend: function (e) {
          e.setRequestHeader("Accept", "application/json")
                }
                    , success: function (e) {
                        null != e && null != e.d && (r = e.d, n && o(r))
                    }
                    , error: function (e, t, o) {

                    }
        
      }
      ), !n) return r
}
    , update: function (e, t, o, n) {
    var r = !1, a = null;
    n && (r = !0);
    var s = window.JSON.stringify(t);
    if ($.ajax({
        type: "POST", async: r, contentType: "application/json;
        charset=utf - 8", datatype: "json", url: Xrm.Page.context.getClientUrl() + "/XRMServices/2011 / OrganizationData.svc / " + o + "Set(guid'" + e + "')", data: s, beforeSend: function (e) {
          e.setRequestHeader("Accept", "application/json"), e.setRequestHeader("X-HTTP-Method", "MERGE")
    }
        , success: function (e) {
            null != e && null != e.d && (a = e.d, r && n(a))
        }
        , error: function (e, t, o) {

        }
        
      }
      ), !r) return a
    }
    , deleteEntity: function (e, t, o) {
    var n = !1, r = null;
    if (o && (n = !0), $.ajax({
        type: "POST", async: n, contentType: "application/json;
        charset=utf - 8", datatype: "json", url: Xrm.Page.context.getClientUrl() + "/XRMServices/2011 / OrganizationData.svc / " + t + "Set(guid'" + e + "')", beforeSend: function (e) {
          e.setRequestHeader("Accept", "application/json"), e.setRequestHeader("X-HTTP-Method", "DELETE")
    }
        , success: function (e) {
            null != e && null != e.d && (r = e.d, n && o(r))
        }
        , error: function (e, t, o) {

        }
        
      }
      ), !n) return r
    }
    , convertRestDateToDateTime: function (e) {
    if (null != e) return new Date(parseInt(e.match(/\/Date\(([0-9]+)(?:.*)\)\//)[1]))
}
    , wcfRequest: function (e, t, o, n, r) {
    $.ajax({
        type: "POST", url: e, data: t, contentType: "application/x-www-form-urlencoded", dataType: "json", processdata: !0, crossDomain: !0, xhrFields: {
            withCredentials: !0
        }
        , success: function (e) {
            o(e)
        }
        , error: function (e) {
            alert(e.responseText)
        }

    }
    )
}
    , fetchRequest: function (e, t, o, n) {
    var r = "";
    r += '<s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/">', r += "  <s:Body>", r += '    <Execute xmlns="http://schemas.microsoft.com/xrm/2011/Contracts/Services" xmlns:i="http://www.w3.org/2001/XMLSchema-instance">', r += '      <request i:type="b:ExecuteFetchRequest" xmlns:a="http://schemas.microsoft.com/xrm/2011/Contracts" xmlns:b="http://schemas.microsoft.com/crm/2011/Contracts">', r += '        <a:Parameters xmlns:c="http://schemas.datacontract.org/2004/07/System.Collections.Generic">', r += "          <a:KeyValuePairOfstringanyType>", r += "            <c:key>FetchXml</c:key>", r += '            <c:value i:type="d:string" xmlns:d="http://www.w3.org/2001/XMLSchema">' + CrmEncodeDecode.CrmXmlEncode(e) + "</c:value>", r += "          </a:KeyValuePairOfstringanyType>", r += "        </a:Parameters>", r += '        <a:RequestId i:nil="true" />', r += "        <a:RequestName>ExecuteFetch</a:RequestName>", r += "      </request>", r += "    </Execute>", r += "  </s:Body>", r += "</s:Envelope>";
    var a = null, s = !1;
    void 0 !== t && null != t && (s = !0);
    var i = Xrm.Page.context.getClientUrl() + "/XRMServices/2011/Organization.svc/web";
    return $.ajax({
        type: "POST", url: i, headers: {
            Accept: "application/xml, text/xml, */*", "Content-Type": "text/xml;
          charset=utf - 8", SOAPAction: "http://schemas.microsoft.com/xrm/2011/Contracts/Services/IOrganizationService/Execute"
        }
        , dataType: "text", async: s, data: r, success: function (e) {
            a = IntoIt.Global.createResultsArray(e), s && t(a)
        }
        , error: function (e) {
            var t = IntoIt.Global.loadXmlDocument(e.responseText);
            void 0 != n && null != n || (n = ""), n += ".fetchRequest()", IntoIt.Global.writeErrorMessage(o, n, t.find("Message").text() + " UserId = " + Xrm.Page.context.getUserId())
        }

    }
    ), a
}
    , createResultsArray: function (e) {
    var t = this.loadXmlDocument(e).find("c\\:value, value")[0];
    fetchResultsText = $(t).text();
    for (var o = IntoIt.Global.loadXmlDocument(fetchResultsText).find("result"), n = new Array, r = 0;
        r < o.length;
        r++) {
        for (var a = {

        }
            , s = 0;
            s < o[r].childNodes.length;
            s++) {
            var i = o[r].childNodes[s].nodeName.replace(".", "_").toLowerCase();
            a[i] = {

            }
                , a[i].value = $(o[r].childNodes[s]).text();
            for (var l = 0;
                l < o[r].childNodes[s].attributes.length;
                l++) a[i][o[r].childNodes[s].attributes[l].name] = $(o[r].childNodes[s].attributes[l]).val()
        }
        n.push(a)
    }
    return n.length > 0 ? n : null
}
    , loadXmlDocument: function (e, t) {
    var o;
    if (t) $.ajax({
        type: "GET", url: e, dataType: "xml", async: !1, success: function (e) {
            o = $(e)
        }
        , error: function (e) {

        }

    }
    );
    else {
        var n = $.parseXML(e);
        o = $(n)
    }
    return o
}
    , getObjectTypeCode: function (e, t, o) {
    var n, r, a = "", s = '<?xml version="1.0"?><soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema"><soap:Body><RetrieveTypeCode xmlns="http://schemas.microsoft.com/crm/2009/WebServices"><entityName>' + e + "</entityName></RetrieveTypeCode></soap:Body></soap:Envelope>", i = Xrm.Page.context.getClientUrl() + "/AppWebServices/LookupService.asmx";
    return $.ajax({
        type: "POST", url: i, headers: {
            Accept: "application/xml, text/xml, */*", "Content-Type": "text/xml;    charset=utf - 8", SOAPAction: "http://schemas.microsoft.com/crm/2009/WebServices/RetrieveTypeCode"
        }
        , dataType: "text", async: !1, data: s, success: function (e) {
            r = IntoIt.Global.loadXmlDocument(e);
            try {
                var t = r.find("RetrieveTypeCodeResult")[0];
                n = $(t).text()
            }
            catch (e) {
                a = e.message
            }

        }
        , error: function (e) {
            r = IntoIt.Global.loadXmlDocument(e.responseText);
            try {
                var t = r.find("description")[0];
                a = $(t).text()
            }
            catch (e) {
                a = e.message
            }

        }

    }
    ), "" != a && (n = null, void 0 != o && null != o || (o = ""), o += ".getObjectTypeCode", IntoIt.Global.writeErrorMessage(t, o, a)), n
}
    , isUserHasRole: function (e) {
    "unknown" != typeof IntoIt.GlobalParameters && void 0 !== IntoIt.GlobalParameters && "unknown" != typeof IntoIt.GlobalParameters.length || (IntoIt.GlobalParameters = {

    }
        , IntoIt.GlobalParameters.userRolesNames = null), void 0 !== IntoIt.GlobalParameters.userRolesNames && "unknown" != typeof IntoIt.GlobalParameters.userRolesNames && null != IntoIt.GlobalParameters.userRolesNames && "unknown" != typeof IntoIt.GlobalParameters.userRolesNames.length || (IntoIt.GlobalParameters.userRolesNames = this.getUserRolesNames());
    for (var t in IntoIt.GlobalParameters.userRolesNames) if (IntoIt.GlobalParameters.userRolesNames[t].Name == e) return !0;
    return !1
}
    , isUserIsMemberOfTeam: function (e, t) {
    var o = "Name eq '" + encodeURIComponent(e) + "'", n = IntoIt.Global.retrieveMultiple("Team", "TeamId", o);
    if (null != n && n.length > 0) {
        var r = "TeamId eq guid'" + (n = n[0].TeamId) + "' and SystemUserId eq guid'" + t + "'", a = IntoIt.Global.retrieveMultiple("TeamMembership", null, r);
        if (a && 1 == a.length) return !0
    }
    return !1
}
    , getUserRolesNames: function () {
    Xrm.Page.context.getUserId();
    var e = Xrm.Page.context.getUserRoles(), t = "RoleSet?$select=Name&$filter=", o = "";
    for (var n in e) o += 0 == n ? "RoleId eq guid'" + e[n] + "'" : " or RoleId eq guid'" + e[n] + "'";
    t += o;
    var r = this.generalRetrieve(t);
    if (null != r && r.length > 0) return r
}
    , trimText: function (e) {
    return $.trim(e)
}
    , getUrlParameters: function (e) {
    var t = {

    }
        ;
    e.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function (e, o, n) {
        t[o] = n
    }
    );
    return t
}
    , parseUrlDataParameter: function (e) {
    var t, o = this.getUrlParameters(e);
    if (t = void 0 != o.data ? o.data : o.Data, "undefined" != (t = decodeURIComponent(t))) {
        var n = {

        }
            , r = t.split("&");
        for (var a in r) {
            var s = r[a].split("=");
            n[s[0]] = s[1]
        }
        return n
    }
    return null
}
    , parseUrlExtraqsParameter: function (e) {
    var t = decodeURIComponent(decodeURIComponent(this.getUrlParameters(e).extraqs));
    if ("undefined" != t) {
        var o = {

        }
            , n = t.split("&");
        for (var r in n) {
            var a = n[r].split("=");
            o[a[0]] = a[1]
        }
        return o
    }
    return null
}
    , getAdvancedFindQueryId: function (e) {
    var t = '<fetch mapping="logical" count="50" version="1.0"><entity name="savedquery"><attribute name="savedqueryid" /><filter><condition attribute="returnedtypecode" operator="eq" value="' + this.getObjectTypeCode(e) + '" /><condition attribute="name" operator="like" value="%תצוגת חיפוש מתקדם%" /></filter></entity></fetch>', o = this.fetchRequest(t);
    return null != o ? o[0].savedqueryid.value : null
}
    , resizeWindowToFullScreen: function () {
    window.top.moveTo(0, 0), window.top.resizeTo(screen.availWidth, screen.availHeight)
}
    , jqId: function (e) {
    return "#" + e.replace(/([.*+?^=!:${
        
      }
() | [\]\/\\])/g, "\\$1")
    }
    , greyout: function (e, t) {
    var o = !0, n = window.top;
    void 0 != t && null != t && (n = t);
    var r = n.document.getElementById("greyout");
    if (null == r) try {
        (r = n.document.createElement("div")).id = "greyout", r.style.position = "absolute", r.style.top = "0px", r.style.left = "0px", r.style.backgroundColor = "#e8e8e8", r.style.filter = "alpha(opacity=80)", r.style.opacity = ".8", r.style.zoom = "1", n.document.body.appendChild(r)
    }
        catch (e) {
            o = !1
        }
    if (e) {
        if (o) try {
            Math.max(n.document.body.scrollHeight, n.document.body.clientHeight), Math.max(n.document.body.scrollWidth, n.document.body.clientWidth);
            (r = n.document.getElementById("greyout")).style.zIndex = "1000", r.style.height = "100%", r.style.width = "100%", r.style.display = "block"
        }
            catch (e) {
                o = !1
            }

    }
    else try {
        r.style.display = "none"
    }
    catch (e) {

    }

}
    , doOnElementReady: function (e, t) {
    var o, n = 0;
    init = function () {
        void 0 === o && (o = setInterval(checkReady, 100))
    }
        , checkReady = function () {
            n > 50 || e().length > 0 ? (clearInterval(o), o = void 0, e().length > 0 && t()) : n++
        }
        , init()
}
    , openReport: function (e, t, o, n) {
    null != t && "" != t || (t = o);
    var r = "Name eq '" + o + "'", a = IntoIt.Global.retrieveMultiple("Report", "ReportId", r);
    if (null != a && a.length > 0) {
        reportId = a[0].ReportId;
        var s = "/" + Xrm.Page.context.getOrgUniqueName() + "/crmreports/viewer/viewer.aspx?action=" + encodeURIComponent(e) + "&helpID=" + encodeURIComponent(t) + "&id=%7b" + encodeURIComponent(reportId) + "%7d&context=" + encodeURIComponent("records") + "&records=" + encodeURIComponent(Xrm.Page.data.entity.getId()) + "&recordstype=" + encodeURIComponent(Xrm.Page.context.getQueryStringParameters().etc), i = .75 * screen.availHeight, l = 800, c = screen.width / 2 - l / 2, u = screen.height / 2 - i / 2;
        n && 1 == n && (i = screen.height - 95, l = screen.width - 10, c = 0, u = 0);
        var d = "location=no,toolbar=no,menubar=no,status=yes,resizable=yes,top=" + u + ",left=" + c + ",height=" + i + ", width=" + l;
        window.open(s, "_blank", d)
    }

}
    , showWaitingMessage: function (e, t, o) {
    if (e) {
        var n = window.top.$("body").width() / 2 - 150 + "px";
        s = $("<div id='messageDiv' align='center' style='width:300px;        border: 1px solid #000000;        background: #F7F3F7;        z - index: 2000;        position: absolute;        left: " + n + "'></div>");
        var r = "";
        void 0 != t && null != t && "" != t && (r += "<div style='font-family:Tahoma,Arial;        font - size: 14px;        font - weight: bold;        padding: 10px 10px 0px 10px'>" + t + "</div>"), r += "<div style='padding: 10px 0px 10px 0px; '><img alt='' src=' / _imgs / AdvFind / progress.gif'/></div>", void 0 != o && null != o && "" != o && (r += "<div style='font - family: Tahoma, Arial; font - size: 12px; padding: 0px 10px 10px 10px'>" + o + "</div>"), s.html(r);        var a = window.top.$("body").height() / 2 - s.height() / 2;        s.css({            top: a        }        ), IntoIt.Global.greyout(!0), $(window.top.document.body).append(s)    }   
        else {
        var s = window.top.$("#messageDiv");
        s.length > 0 && s.remove(), IntoIt.Global.greyout(!1)
    }

}
    , getUserFullName: function (e) {
    e || (e = Xrm.Page.context.getUserId());
    var t = IntoIt.Global.retrieve("SystemUser", e, "FullName");
    return null != t ? t.FullName : ""
}
    , getUserDomainName: function (e) {
    e || (e = Xrm.Page.context.getUserId());
    var t = IntoIt.Global.retrieve("SystemUser", e, "DomainName");
    return null != t ? t.DomainName.split("\\").length > 1 ? t.DomainName.split("\\")[1] : t.DomainName : ""
}
    , writeErrorMessage: function (e, t, o) {

}
    , executeCustomAction: function (e, t) {
    var o = null, n = !1;
    return void 0 !== t && null != t && (n = !0), "undefined" == typeof CustomActionExecutor && (CustomActionExecutor = {
        Execute: function (e) {
            var t = new XMLHttpRequest;
            t.open("POST", CustomActionExecutor.GetServiceUrl(), !!e.async);
            try {
                t.responseType = "msxml-document"
            }
            catch (e) {

            }
            t.setRequestHeader("Accept", "application/xml, text/xml, */*"), t.setRequestHeader("Content-Type", "text/xml;          charset = utf - 8"), t.setRequestHeader("SOAPAction", "http://schemas.microsoft.com/xrm/2011/Contracts/Services/IOrganizationService/Execute"), t.onreadystatechange = function () {
                4 == t.readyState && (200 == t.status ? CustomActionExecutor.ProcessSoapResponse(t.responseXML, e.successCallback, e.errorCallback) : e.errorCallback(CustomActionExecutor.ProcessSoapError(t.responseXML)))
          }
        , t.send(e.requestXml)
    }
        , ProcessSoapResponse: function (e, t) {
            try {
                e.setProperty("SelectionNamespaces", ["xmlns:s='http://schemas.xmlsoap.org/soap/envelope/'", "xmlns:a='http://schemas.microsoft.com/xrm/2011/Contracts'", "xmlns:i='http://www.w3.org/2001/XMLSchema-instance'", "xmlns:b='http://schemas.microsoft.com/crm/2011/Contracts'", "xmlns:c='http://schemas.datacontract.org/2004/07/System.Collections.Generic'"].join(" "))
            }
            catch (e) {

            }
            var o = CustomActionExecutor._selectNodes(e, "//a:Results/a:KeyValuePairOfstringanyType");
            t(CustomActionExecutor.ObjectifyNodes(o))
        }
        , ProcessSoapError: function (e) {
        try {
            e.setProperty("SelectionNamespaces", ["xmlns:s='http://schemas.xmlsoap.org/soap/envelope/'", "xmlns:a='http://schemas.microsoft.com/xrm/2011/Contracts'", "xmlns:i='http://www.w3.org/2001/XMLSchema-instance'", "xmlns:b='http://schemas.microsoft.com/crm/2011/Contracts'", "xmlns:c='http://schemas.datacontract.org/2004/07/System.Collections.Generic'"].join(" "))
        }
        catch (e) {

        }
        var t = CustomActionExecutor._selectSingleNode(e, "//s:Fault/faultstring");
        return new Error(CustomActionExecutor._getNodeText(t))
    }
        , ObjectifyNodes: function (e) {
        for (var t = {

        }
            , o = 0;
            o < e.length;
            o++) {
            var n = CustomActionExecutor._getNodeText(e[o].firstChild), r = e[o].childNodes[1];
            t[n] = CustomActionExecutor.ObjectifyNode(r)
        }
        return t
    }
        , ObjectifyNode: function (e) {
        if (null != e.attributes) {
            if (null != e.attributes.getNamedItem("i:nil") && "true" == e.attributes.getNamedItem("i:nil").nodeValue) return null;
            switch (null == e.attributes.getNamedItem("i:type") ? "c:string" : e.attributes.getNamedItem("i:type").nodeValue) {
                case "a:EntityReference": return {
                    id: CustomActionExecutor._getNodeText(e.childNodes[0]), entityType: CustomActionExecutor._getNodeText(e.childNodes[1])
                }
                    ;
                case "a:Entity": return CustomActionExecutor.ObjectifyRecord(e);
                case "a:EntityCollection": return CustomActionExecutor.ObjectifyCollection(e.firstChild);
                case "c:dateTime": return CustomActionExecutor.ParseIsoDate(CustomActionExecutor._getNodeText(e));
                case "c:guid": case "c:string": return CustomActionExecutor._getNodeText(e);
                case "c:int": return parseInt(CustomActionExecutor._getNodeText(e));
                case "a:OptionSetValue": return parseInt(CustomActionExecutor._getNodeText(e.childNodes[0]));
                case "c:boolean": return "true" == CustomActionExecutor._getNodeText(e.childNodes[0]);
                case "c:double": case "c:decimal": case "a:Money": return parseFloat(CustomActionExecutor._getNodeText(e.childNodes[0]));
                default: return null
            }

        }
        return null
    }
        , ObjectifyCollection: function (e) {
        for (var t = [], o = 0;
            o < e.childNodes.length;
            o++) t.push(CustomActionExecutor.ObjectifyRecord(e.childNodes[o]));
        return t
    }
        , ObjectifyRecord: function (e) {
        var t = {

        }
            ;
        return t.logicalName = void 0 !== e.childNodes[4].text ? e.childNodes[4].text : e.childNodes[4].textContent, t.id = void 0 !== e.childNodes[3].text ? e.childNodes[3].text : e.childNodes[3].textContent, t.attributes = CustomActionExecutor.ObjectifyNodes(e.childNodes[0].childNodes), t.formattedValues = CustomActionExecutor.ObjectifyNodes(e.childNodes[2].childNodes), t
    }
        , ParseIsoDate: function (e) {
        if (null == e || !e.match(CustomActionExecutor.isoDateExpression)) return null;
        var t = CustomActionExecutor.isoDateExpression.exec(e);
        return new Date(Date.UTC(parseInt(t[1], 10), parseInt(t[2], 10) - 1, parseInt(t[3], 10), parseInt(t[4], 10) - ("" == t[8] || "Z" == t[8] ? 0 : parseInt(t[8])), parseInt(t[5], 10), parseInt(t[6], 10)))
    }
        , GetServiceUrl: function () {
        var e = null;
        return "function" == typeof GetGlobalContext ? e = GetGlobalContext() : "undefined" != typeof Xrm && (e = Xrm.Page.context), e.getClientUrl() + "/XRMServices/2011/Organization.svc/web"
    }
        , _selectNodes: function (e, t) {
        if (void 0 !== e.selectNodes) return e.selectNodes(t);
        for (var o = [], n = e.evaluate(t, e, CustomActionExecutor._NSResolver, XPathResult.ANY_TYPE, null), r = n.iterateNext();
            r;
        ) o.push(r), r = n.iterateNext();
        return o
    }
        , _selectSingleNode: function (e, t) {
        if (void 0 !== e.selectSingleNode) return e.selectSingleNode(t);
        var o = (new XPathEvaluator).evaluate(t, e, CustomActionExecutor._NSResolver, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
        return null != o ? o.singleNodeValue : null
    }
        , _getNodeText: function (e) {
        return void 0 !== e.text ? e.text : e.textContent
    }
        , _isNodeNull: function (e) {
        return null == e || null != e.attributes.getNamedItem("i:nil") && "true" == e.attributes.getNamedItem("i:nil").value
    }
        , _getNodeName: function (e) {
        return void 0 !== e.baseName ? e.baseName : e.localName
    }
        , _NSResolver: function (e) {
        return {
            s: "http://schemas.xmlsoap.org/soap/envelope/", a: "http://schemas.microsoft.com/xrm/2011/Contracts", i: "http://www.w3.org/2001/XMLSchema-instance", b: "http://schemas.microsoft.com/crm/2011/Contracts", c: "http://schemas.datacontract.org/2004/07/System.Collections.Generic"
        }
        [e] || null
    }
        , isoDateExpression: /^(\d{    4}        ) -(\d{    2}        ) -(\d{    2}        ) T(\d{    2        }): (\d{    2}        ): (\d{    2}        ) \.?(\d *)?(Z | [+-]\d{    2}        ?(: \d{    2}        )?)?$ /, __namespace: !0      }      ), CustomActionExecutor.Execute({
    requestXml: e, async: n, successCallback: function (e) {
        o = e, n && t(o)
    }
    , errorCallback: function (e) {
        o = e, n && t(o)
    }

}
), o
    }
    , getSystemParam: function (e) {
    "unknown" != typeof IntoIt.GlobalParameters && void 0 !== IntoIt.GlobalParameters && "unknown" != typeof IntoIt.GlobalParameters.length || (IntoIt.GlobalParameters = {

    }
        , IntoIt.GlobalParameters.systemParams = null), void 0 !== IntoIt.GlobalParameters.systemParams && "unknown" != typeof IntoIt.GlobalParameters.systemParams && null != IntoIt.GlobalParameters.systemParams && "unknown" != typeof IntoIt.GlobalParameters.systemParams.length || this.getSystemParameters();
    for (var t in IntoIt.GlobalParameters.systemParams) if (IntoIt.GlobalParameters.systemParams[t].ey_name.value == e) return IntoIt.GlobalParameters.systemParams[t].ey_value.value;
    return null
}
    , getSystemParameters: function () {
    var e = IntoIt.Global.fetchRequest('<fetch version="1.0" output-format="xml-platform" mapping="logical" distinct="false">  <entity name="ey_system_params">    <attribute name="ey_name" />    <attribute name="ey_value" />  </entity></fetch>', null, this.ERROR_LOGGER_FUNCTION_NAME, "getSystemParameters()");
    null != e && (IntoIt.GlobalParameters.systemParams = e)
}
    , getDomField: function (e) {
    for (var t = 0;
        t <= 2;
        t++) {
        var o = window.top.$("#contentIFrame" + t).contents().find("#" + e);
        if (o.length > 0) return o
    }
    return window.top.$("#contentIFrame" + t).contents().find("#" + e)
}
    , callCustomAction: function (e, t, o) {
    var n = new XMLHttpRequest;    n.open("POST", Xrm.Page.context.getClientUrl() + ODataEndpoint + e, !0), n.setRequestHeader("Accept", "application/json"), n.setRequestHeader("Content-Type", "application/json;      charset = utf - 8"), n.setRequestHeader("OData - MaxVersion", "4.0"), n.setRequestHeader("OData - Version", "4.0"), n.onreadystatechange = function (e) {
        if (4 == this.readyState) if (n.onreadystatechange = null, 200 == this.status || 204 == this.status) o(this);
    else {
        var t = JSON.parse(this.response).error;
        alert(t.message)
    }

}
      , n.send(JSON.stringify(t))
    }
    
  }
  , IntoIt.Page = {
    get: function (e) {
        return Xrm.Page.getAttribute(e).getValue()
    }
    , set: function (e, t) {
        return Xrm.Page.getAttribute(e).setValue(t)
    }
    , getAttribute: function (e) {
        return Xrm.Page.getAttribute(e)
    }
    , getControl: function (e) {
        return Xrm.Page.getControl(e)
    }
    , setSubmitMode: function (e, t) {
        return Xrm.Page.getAttribute(e).setSubmitMode(t)
    }
    , setRequiredLevel: function (e, t) {
        return Xrm.Page.getAttribute(e).setRequiredLevel(t)
    }
    , setDisabledField: function (e, t, o) {
        0 == t && Xrm.Page.ui.getFormType() != CRM_FORM_TYPE_CREATE && Xrm.Page.ui.getFormType() != CRM_FORM_TYPE_UPDATE || (this.getControl(e).setDisabled(t), o && this.getAttribute(e).setValue(null))
    }
    , setVisibleField: function (e, t) {
        this.getControl(e).setVisible(t)
    }
    , setVisibleSection: function (e, t, o) {
        Xrm.Page.ui.tabs.get(e).sections.get(t).setVisible(o)
    }
    , setVisibleTab: function (e, t) {
        Xrm.Page.ui.tabs.get(e).setVisible(t)
    }
    , collapseTab: function (e, t) {
        t ? Xrm.Page.ui.tabs.get(e).setDisplayState("collapsed") : Xrm.Page.ui.tabs.get(e).setDisplayState("expanded")
    }
    , clearFormFields: function () {
        Xrm.Page.data.entity.attributes.forEach(function (e, t) {
            "leadqualitycode" != e.getName() && e.setValue(null)
        }
        )
    }
    , setDisabledSectionFields: function (e, t, o, n) {
        0 == o && Xrm.Page.ui.getFormType() != CRM_FORM_TYPE_CREATE && Xrm.Page.ui.getFormType() != CRM_FORM_TYPE_UPDATE || Xrm.Page.ui.tabs.get(e).sections.get(t).controls.forEach(function (e, t) {
            var r = e.getName();
            Xrm.Page.getControl(r).setDisabled(o), n && e.setValue(null)
        }
        )
    }
    , setLookup: function (e, t, o, n) {
        var r = new Array;
        r[0] = new Object, -1 == t.indexOf("{        ") && (t = "{            " + t), -1 == t.indexOf("        }        ") && (t += "      }      "), t = t.toUpperCase();
      r[0].id = t, r[0].name = o, r[0].entityType = n, r[0].type = "lookup", this.set(e, r)
}
    , expandTextFieldOnDoubleClick: function (e, t) {
        var o = $(IntoIt.Global.jqId(e));
        o.length > 0 && o.on("dblclick", function () {
            var o = window.top;
            t && (o = t), IntoIt.Global.greyout(!0, o);
            var n = $(o).width() - 200, r = $(o).height() - 200, a = $(o).height() / 2 - r / 2, s = $(o).width() / 2 - n / 2, i = $("<div id='divFrame'></div>");
            i.css("width", n + "px"), i.css("height", r + "px"), i.css("top", a + "px"), i.css("left", s + "px"), i.css("position", "absolute"), i.css("z-index", "2000"), i.css("background-color", "#FFFFFF"), i.css("display", "none");
            var l = $("<div id='divHidden'></div>");
            l.css("display", "inline-block"), l.css("text-align", "center");
            var c = $("<div id='divText'></div>");
            c.css("width", n - 80 + "px"), c.css("height", r - 120 + "px"), c.css("padding", "20px"), c.css("margin", "20px"), c.css("border", "1px solid #CCCCCC"), c.css("text-align", "right"), c.css("font-size", "14px"), c.css("line-height", "130%"), c.css("overflow", "auto"), c.css("display", "inline-block");
            var u = $("<input type='button' id='btnCloseDivForText' />");
            u.css("width", "100px"), u.attr("value", "סגור"), u.on("click", function () {
                i.remove(), IntoIt.Global.greyout(!1, o)
            }
            ), l.append(c), l.append(u), i.append(l), c.html($(IntoIt.Global.jqId(e)).text().replace(/\n/g, "<br/ >")), o.document.body.appendChild(i[0]), i.slideDown(500), $(o).on("resize", function () {
                var e = $(o).width() - 200, t = $(o).height() - 200, n = $(o).height() / 2 - t / 2, r = $(o).width() / 2 - e / 2;
                i.css("width", e + "px"), i.css("height", t + "px"), i.css("top", n + "px"), i.css("left", r + "px"), c.css("width", e - 80 + "px"), c.css("height", t - 120 + "px")
            }
            )
        }
        )
    }
    
  }
  
}
loadIntoIt(), Date.prototype.toFormattedString = function (e) {
    var t = this, o = "";
    return o += e.replace(/dd|mm|yyyy|MM|hh|ss|ms|APM|\s|\/|\-|,|\./gi, function () {
        switch (arguments[0]) {
            case "dd": var e = t.getDate();
                return e < 10 ? "0" + e : e;
            case "mm": var o = t.getMonth() + 1;
                return o < 10 ? "0" + o : o;
            case "yyyy": return t.getFullYear();
            case "hh": var n = t.getHours();
                return n < 10 ? "0" + n : n;
            case "MM": var r = t.getMinutes();
                return r < 10 ? "0" + r : r;
            case "ss": var a = t.getSeconds();
                return a < 10 ? "0" + a : a;
            case "ms": return t.getMilliseconds();
            case "APM": return t.getHours() < 12 ? "AM" : "PM";
            default: return arguments[0]
        }

    }
    )
}
    ;