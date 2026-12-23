import Link from "next/link";
import { CheckCircle2, MessageCircle, Package, Printer, UserPlus } from "lucide-react";
import { readDbAsync } from "@/lib/db";
import { formatDistrictLabel, formatLkr, whatsappLink } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function OrderSuccessPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  const db = await readDbAsync();
  const order = db.orders.find(
    (o) => o.orderNumber.toUpperCase() === orderId.toUpperCase() || o.id === orderId
  );

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="font-heading text-3xl font-bold text-brand">Order Not Found</h1>
        <p className="mt-2 text-xs text-cocoa/70">
          Use our Order Tracking page to look up your EVLIA order with Order ID &amp; Phone Number.
        </p>
        <Link href="/track-order" className="btn-primary mt-5 text-xs">
          Go to Order Tracking
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="rounded-[2rem] border border-blush bg-white p-6 shadow-soft md:p-10">
        {/* Warm Peach Circle EVLIA Seal */}
        <div className="text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/logo/evlia-circle.png"
            alt="EVLIA Seal"
            className="mx-auto h-28 w-28 object-contain"
          />
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-sage/25 px-3.5 py-1 text-xs font-bold text-sage-dark">
            <CheckCircle2 size={14} />
            Order Confirmed &amp; Stock Reserved
          </span>
          <h1 className="mt-3 font-heading text-4xl font-bold text-brand">
            Thank you, {order.customerName}!
          </h1>
          <p className="mt-1 text-sm text-cocoa/75">
            Order ID: <strong className="text-brand">{order.orderNumber}</strong>
          </p>
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-blush-soft/60 px-4 py-2 text-xs font-medium text-cocoa">
            <MessageCircle size={14} className="text-[#1f9d55]" />
            WhatsApp confirmation queued for <strong>{order.customerPhone}</strong>
          </p>
        </div>

        {/* Itemized Invoice Summary */}
        <div className="mt-8 rounded-2xl border border-blush/60 bg-cream p-5">
          <div className="flex flex-wrap justify-between gap-2 border-b border-blush/50 pb-3 text-xs">
            <div>
              <p className="font-bold text-brand">Shipping To</p>
              <p className="text-cocoa/80">
                {order.addressLine}, {order.city}, {formatDistrictLabel(order.district)}
              </p>
            </div>
            <div className="text-right">
              <p className="font-bold text-brand">Payment</p>
              <p className="text-cocoa/80">
                {order.paymentMethod} ({order.paymentStatus})
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-12 w-10 rounded-lg object-cover"
                  />
                  <div>
                    <p className="font-bold text-cocoa">{item.title}</p>
                    <p className="text-cocoa/65">
                      {item.ageStage} · {item.colorName} × {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-bold text-brand">
                  {formatLkr(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          {order.giftMessage && (
            <div className="mt-4 rounded-xl bg-white p-3 text-xs italic text-cocoa/80">
              <strong>Gift Card Note:</strong> &ldquo;{order.giftMessage}&rdquo;
            </div>
          )}

          <div className="mt-4 space-y-1 border-t border-blush/50 pt-3 text-xs">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatLkr(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{order.shippingFee === 0 ? "FREE" : formatLkr(order.shippingFee)}</span>
            </div>
            {order.giftWrapFee > 0 && (
              <div className="flex justify-between">
                <span>Gift Wrap</span>
                <span>{formatLkr(order.giftWrapFee)}</span>
              </div>
            )}
            {order.discount > 0 && (
              <div className="flex justify-between text-sage-dark font-semibold">
                <span>Promo Discount</span>
                <span>-{formatLkr(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between pt-2 text-base font-bold text-brand">
              <span>Total</span>
              <span>{formatLkr(order.total)}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href={`/track-order?order=${encodeURIComponent(order.orderNumber)}&phone=${encodeURIComponent(order.customerPhone)}`}
            className="btn-primary gap-2 text-xs"
          >
            <Package size={15} />
            Track Order Live
          </Link>
          <a
            href={whatsappLink(
              `Hi EVLIA! I just placed order ${order.orderNumber} (${formatLkr(order.total)}). Please confirm delivery!`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-xs font-bold text-white"
          >
            <MessageCircle size={15} />
            Confirm on WhatsApp
          </a>
          <Link href="/register" className="btn-secondary gap-1.5 text-xs">
            <UserPlus size={14} />
            Create Account to Save Baby Profile
          </Link>
        </div>

        <p className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-cocoa/55">
          <Printer size={13} />
          Tip: Press Ctrl+P / Share → Print to save your EVLIA PDF invoice.
        </p>
      </div>
    </div>
  );
}
