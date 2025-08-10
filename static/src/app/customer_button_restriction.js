import { PosStore } from "@point_of_sale/app/store/pos_store";
import { patch } from "@web/core/utils/patch";
import { NumberPopup } from "@point_of_sale/app/utils/input_popups/number_popup";
import { _t } from "@web/core/l10n/translation";
import { WarningDialog } from "@web/core/errors/error_dialogs";
import { makeAwaitable } from "@point_of_sale/app/store/make_awaitable_dialog";

patch(PosStore.prototype, {
    setup(env, options) {
        super.setup(env, options);
        this.dialog = this.env.services.dialog;
    },

    async selectPartner(...args) {
        const pin = await makeAwaitable(this.dialog, NumberPopup, {
            title: _t("Password"),
            startingValue: "",
        });

        if (pin === null || pin === undefined) {
            return;
        }

        if (String(pin) === "123") {
            return super.selectPartner(...args);
        }

        this.dialog.add(WarningDialog, {
            title: _t("Access Denied"),
            message: _t("The pin you entered isn't correct. If you really really need access, You can ask your administrator"),
        });
    }
});
