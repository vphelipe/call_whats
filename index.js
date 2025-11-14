// @name         WhatsApp Web Calling Enabler
// @version      1.0
// @description  Enable calling features in WhatsApp Web by overriding AB test configurations.
// @author       instagram.com/vphelipee

const encodeProtobuf_original = require("WAWebABProps").getABPropConfigValue

function wrapModuleFunction(func, wrapper) {
    return function (...args) {
        return wrapper(func, ...args);
    };
}

require("WAWebABProps").getABPropConfigValue = wrapModuleFunction(encodeProtobuf_original, (func, ...args) => {
    const [key] = args;
    switch (key) {
        case 'enable_web_calling':
        case 'enable_web_group_calling':
        case 'web_voip_call_tab_new_call':
            return true;
        case 'calling_lid_version':
            return 1;
        case 'heartbeat_interval_s':
            return 5;
        default:
            const result = func(...args);
            return result;
    }
});
