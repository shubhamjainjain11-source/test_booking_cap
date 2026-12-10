sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"shujain/manageorder/test/integration/pages/POSetList",
	"shujain/manageorder/test/integration/pages/POSetObjectPage",
	"shujain/manageorder/test/integration/pages/POItemSetObjectPage"
], function (JourneyRunner, POSetList, POSetObjectPage, POItemSetObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('shujain/manageorder') + '/test/flp.html#app-preview',
        pages: {
			onThePOSetList: POSetList,
			onThePOSetObjectPage: POSetObjectPage,
			onThePOItemSetObjectPage: POItemSetObjectPage
        },
        async: true
    });

    return runner;
});

