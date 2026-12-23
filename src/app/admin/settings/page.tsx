"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Save, Webhook } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatDistrictLabel } from "@/lib/site";
import type { CourierName, StoreSettings } from "@/types";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => setSettings(d.settings))
      .catch(() => {});
  }, []);

  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!settings) return;
    await fetch("/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  if (!settings) {
    return (
      <AdminShell title="Store & WhatsApp Settings">
        <p className="text-xs text-cocoa/65">Loading store configuration...</p>
      </AdminShell>
    );
  }

  return (
    <AdminShell
      title="Store, Delivery & WhatsApp Settings"
      subtitle="Update Announcement Bar text, Sri Lanka district courier fees, and n8n / WhatsApp Cloud API webhooks."
    >
      <form onSubmit={saveSettings} className="space-y-6 text-xs">
        {/* Announcement Bar & Core Storefront */}
        <section className="rounded-3xl border border-blush/70 bg-white p-6 shadow-sm space-y-4">
          <h2 className="font-heading text-2xl font-bold text-brand">Storefront &amp; Shipping Rules</h2>
          <div>
            <label className="font-bold text-cocoa">Top Announcement Bar Text (Live)</label>
            <input
              value={settings.announcementText}
              onChange={(e) => setSettings({ ...settings, announcementText: e.target.value })}
              className="mt-1 w-full rounded-xl border border-blush bg-cream px-4 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="font-bold text-cocoa">WhatsApp Business #</label>
              <input
                value={settings.whatsappNumber}
                onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none"
              />
            </div>
            <div>
              <label className="font-bold text-cocoa">Free Shipping Threshold (Rs.)</label>
              <input
                type="number"
                value={settings.freeShippingThreshold}
                onChange={(e) =>
                  setSettings({ ...settings, freeShippingThreshold: Number(e.target.value) })
                }
                className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none"
              />
            </div>
            <div>
              <label className="font-bold text-cocoa">Colombo Express Fee (Rs.)</label>
              <input
                type="number"
                value={settings.colomboExpressFee}
                onChange={(e) =>
                  setSettings({ ...settings, colomboExpressFee: Number(e.target.value) })
                }
                className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none"
              />
            </div>
          </div>
        </section>

        {/* WhatsApp Cloud API + n8n Webhook Status */}
        <section className="rounded-3xl border border-blush/70 bg-white p-6 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-brand">
              <Webhook size={18} /> WhatsApp Cloud API &amp; n8n Automation
            </h2>
            <span className="badge-trust">
              {settings.whatsappCloudConnected ? "Connected" : "Paused"}
            </span>
          </div>
          <div>
            <label className="font-bold text-cocoa">n8n Incoming Order Webhook URL</label>
            <input
              value={settings.n8nWebhookUrl}
              onChange={(e) => setSettings({ ...settings, n8nWebhookUrl: e.target.value })}
              className="mt-1 w-full rounded-xl border border-blush bg-cream px-4 py-2.5 font-mono text-xs outline-none"
            />
          </div>
        </section>

        {/* Courier Tracking URL Templates */}
        <section className="rounded-3xl border border-blush/70 bg-white p-6 shadow-sm space-y-3">
          <h2 className="font-heading text-2xl font-bold text-brand">
            Sri Lanka Courier Tracking URL Templates
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {(Object.keys(settings.courierTemplates) as CourierName[]).map((courier) => (
              <div key={courier}>
                <label className="font-bold text-cocoa">{courier}</label>
                <input
                  value={settings.courierTemplates[courier]}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      courierTemplates: {
                        ...settings.courierTemplates,
                        [courier]: e.target.value,
                      },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2 font-mono text-[11px] outline-none"
                />
              </div>
            ))}
          </div>
        </section>

        {/* District Delivery Fees */}
        <section className="rounded-3xl border border-blush/70 bg-white p-6 shadow-sm">
          <h2 className="font-heading text-2xl font-bold text-brand">
            Sri Lanka District Delivery Fees (LKR)
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
            {Object.entries(settings.districtFees).map(([dist, fee]) => (
              <div key={dist}>
                <label className="font-semibold text-cocoa/80">{formatDistrictLabel(dist)}</label>
                <input
                  type="number"
                  value={fee}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      districtFees: {
                        ...settings.districtFees,
                        [dist]: Number(e.target.value),
                      },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2 font-bold outline-none"
                />
              </div>
            ))}
          </div>
        </section>

        <div className="flex items-center gap-3">
          <button type="submit" className="btn-primary gap-2 px-8 py-3.5">
            <Save size={15} /> Save All Settings
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sage-dark">
              <CheckCircle2 size={16} /> Settings updated live!
            </span>
          )}
        </div>
      </form>
    </AdminShell>
  );
}
