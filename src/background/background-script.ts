chrome.webNavigation.onCompleted.addListener(async (details) => {
    chrome.action.setBadgeText({ text: "OFF" });
    chrome.action.setBadgeBackgroundColor({ color: "#f2f2f2" });
    chrome.action.setBadgeTextColor({ color: "#202124" });
});

chrome.action.onClicked.addListener(async (tab: chrome.tabs.Tab) => {
    const prevState = await chrome.action.getBadgeText({ tabId: tab.id });
    const nextState = prevState === 'ON' ? 'OFF' : 'ON';
    const state = nextState === 'ON' ? true : false;
    chrome.action.setBadgeText({ tabId: tab.id, text: nextState });


    // chrome.tabs.sendMessage(<number>tab.id, { action: "run", state: state }, function (response) {
    //     console.log("Respuesta del Content:", response);
    // });

    chrome.tabs.sendMessage(tab.id!, { action: "get_state" }, function (response) {
        console.log("Respuesta del Content:", response);
        if (response === undefined) {
            console.log("ERROR--> ", chrome.runtime.lastError);
            chrome.scripting.executeScript({ target: { tabId: tab.id! }, files: ['./content/content-script.js'] });
            // chrome.tabs.sendMessage(<number>tab.id, { action: "run", state: state }, response => console.log("Respuesta del Content:", response));
        }
        else {
            chrome.tabs.sendMessage(<number>tab.id, { action: "run", state: state }, response => console.log("Respuesta del Content:", response));
        }

    });
});




// chrome.action.setIcon({
//     path: {
//         '16': '/icons/on/icon16.png',
//         '32': '/icons/on/icon32.png',
//         '48': '/icons/on/icon48.png',
//         '128': '/icons/on/icon128.png'
//     }
// });


// chrome.action.setIcon({
//     path: {
//         '16': '/icons/off/icon16.png',
//         '32': '/icons/off/icon32.png',
//         '48': '/icons/off/icon48.png',
//         '128': '/icons/off/icon128.png'
//     }
// });
