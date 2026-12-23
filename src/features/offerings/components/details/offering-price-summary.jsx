import { getOfferingConfig } from "../../config/offering-types";

export function OfferingPriceSummary({
    offering,
    locale = "ar",
}) {
    const config = getOfferingConfig(offering.type);

    if (!config) return null;

    const t = config.labels[locale] ?? config.labels.ar;

    const formatPrice = (value) => {
        if (value == null) return "—";

        return new Intl.NumberFormat("en-US", {
            maximumFractionDigits: 0,
        }).format(value);
    };

    const prices = [
        {
            label: t.price,
            value: offering[config.priceKey],
        },
        {
            label: t.deposit,
            value: offering[config.depositKey],
        },
    ];

    return (
        <section
            aria-label={
                locale === "ar" ? "تفاصيل الأسعار" : "Pricing Details"
            }
            className="grid grid-cols-2 divide-x divide-[#20AAA6]/35 rounded-[20px] bg-[#E8F9F7] p-5"
        >
            {prices.map((item) => (
                <div
                    key={item.label}
                    className="flex min-w-0 flex-col items-center justify-center px-3 text-center"
                >
                    <p className="text-xs text-[#8B9BA0] sm:text-sm">
                        {item.label}
                    </p>

                    <strong className="mt-3 text-xl font-black text-[#071F1D] sm:text-2xl">
                        {formatPrice(item.value)}
                    </strong>

                    <span className="mt-1 text-xs font-medium text-[#8B9BA0]">
                        {offering.currency ?? "EGP"}
                    </span>
                </div>
            ))}
        </section>
    );
}
