package com.mrapps.mindfinity;

import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClient.BillingResponseCode;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.InAppMessageParams;
import com.android.billingclient.api.InAppMessageResult;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.QueryPurchasesParams;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.function.Consumer;

/**
 * Tells the web app whether a subscription is paid again by itself. The purchase plugin leaves that out on Android.
 * It only reads: buying and acknowledging stay with the purchase plugin, and every call here has its own connection.
 */
@CapacitorPlugin(name = "AutoPay")
public class AutoPayPlugin extends Plugin {

    /** found: there is such a plan. renews: it will be paid again. onHold: a payment failed, and the plan waits for it. */
    @PluginMethod
    public void status(PluginCall call) {
        String productId = call.getString("productId", "");
        QueryPurchasesParams plans = QueryPurchasesParams.newBuilder()
            .setProductType(BillingClient.ProductType.SUBS)
            .includeSuspendedSubscriptions(true)
            .build();
        connect(call, client -> client.queryPurchasesAsync(plans, (result, purchases) -> {
            client.endConnection();
            if (result.getResponseCode() != BillingResponseCode.OK) {
                call.reject(result.getDebugMessage(), "QUERY_PURCHASES_FAILED");
                return;
            }
            JSObject answer = new JSObject();
            answer.put("found", false);
            for (Purchase purchase : purchases) {
                if (!purchase.getProducts().contains(productId) || purchase.getPurchaseState() != Purchase.PurchaseState.PURCHASED) continue;
                answer.put("found", true);
                answer.put("renews", purchase.isAutoRenewing());
                answer.put("onHold", purchase.isSuspended());
                // A plan that is running counts more than an old one that waits for its payment.
                if (!purchase.isSuspended()) break;
            }
            call.resolve(answer);
        }));
    }

    /** Lets Google Play say that a payment failed, with a button that fixes it. It shows nothing when all is well. */
    @PluginMethod
    public void remind(PluginCall call) {
        InAppMessageParams message = InAppMessageParams.newBuilder()
            .addInAppMessageCategoryToShow(InAppMessageParams.InAppMessageCategoryId.TRANSACTIONAL)
            .build();
        connect(call, client -> getActivity().runOnUiThread(() -> client.showInAppMessages(getActivity(), message, result -> {
            client.endConnection();
            JSObject answer = new JSObject();
            answer.put("updated", result.getResponseCode() == InAppMessageResult.InAppMessageResponseCode.SUBSCRIPTION_STATUS_UPDATED);
            call.resolve(answer);
        })));
    }

    private void connect(PluginCall call, Consumer<BillingClient> work) {
        BillingClient client = BillingClient.newBuilder(getContext())
            .setListener((result, purchases) -> {})
            .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
            .build();
        AtomicBoolean answered = new AtomicBoolean(false);
        client.startConnection(new BillingClientStateListener() {
            @Override
            public void onBillingSetupFinished(BillingResult result) {
                if (!answered.compareAndSet(false, true)) return;
                if (result.getResponseCode() == BillingResponseCode.OK) {
                    work.accept(client);
                } else {
                    client.endConnection();
                    call.reject(result.getDebugMessage(), "BILLING_UNAVAILABLE");
                }
            }

            @Override
            public void onBillingServiceDisconnected() {
                if (answered.compareAndSet(false, true)) call.reject("Google Play is not connected", "SERVICE_DISCONNECTED");
            }
        });
    }
}
