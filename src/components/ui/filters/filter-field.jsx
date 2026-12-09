
import { SelectField } from "./select-field";
import { RangeField } from "./range-field";

const fieldComponents = {
    select: SelectField,
    range: RangeField,
};

export function FilterField({
    field,
    values,
    onChange,
    locale = "ar",
}) {
    const Component = fieldComponents[field.type];

    if (!Component) {
        return null;
    }

    const label = field.label?.[locale] ?? field.label;

    if (field.type === "range") {
        return (
            <RangeField
                label={label}
                minId={field.minKey}
                maxId={field.maxKey}
                minValue={values[field.minKey] ?? ""}
                maxValue={values[field.maxKey] ?? ""}
                onMinChange={(value) =>
                    onChange(field.minKey, value)
                }
                onMaxChange={(value) =>
                    onChange(field.maxKey, value)
                }
                minLabel={locale === "ar" ? "من" : "From"}
                maxLabel={locale === "ar" ? "إلى" : "To"}
                suffix={field.suffix?.[locale] ?? field.suffix}
                min={field.min ?? 0}
                step={field.step ?? 1}
            />
        );
    }

    const options = (field.options ?? [])
        .filter(
            (option) =>
                !field.dependsOn ||
                !values[field.dependsOn] ||
                option.parentValue === values[field.dependsOn]
        )
        .map((option) => ({
            value: option.value,
            label: option.label?.[locale] ?? option.label,
        }));

    return (
        <Component
            id={field.key}
            label={label}
            value={values[field.key] ?? ""}
            onChange={(value) => onChange(field.key, value)}
            options={options}
            placeholder={locale === "ar" ? "الكل" : "All"}
            locale={locale}
        />
    );
}
