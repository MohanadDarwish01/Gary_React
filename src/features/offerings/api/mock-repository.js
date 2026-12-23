
import "server-only";

import { getOfferingBySlug as findMockOfferingBySlug, } from "@/features/offerings/data/offering-details";
import { filterOfferings } from "@/lib/offerings";
import { paginate } from "@/lib/pagination";
import { offerings } from "../data/offerings";

export const mockOfferingsRepository = {
  async getAll(filters = {}) {
    const { type, page = 1, perPage = 6 } = filters;

    // Apply shared filters without restricting the type.
    const filtered = filterOfferings(offerings, {
      ...filters,
      type: "",
    });

    // Calculate tabs counts before type filtering.
    const counts = {
      all: filtered.length,
      investment: filtered.filter(
        (item) => item.type === "investment"
      ).length,
      units: filtered.filter(
        (item) => item.type === "units"
      ).length,
    };

    // Apply selected type.
    const activeType = ["units", "investment"].includes(type)
      ? type
      : "all";

    const results =
      activeType === "all"
        ? filtered
        : filtered.filter(
            (item) => item.type === activeType
          );

    const pagination = paginate(results, page, perPage);

    return {
      data: pagination.items,
      counts,
      activeType,
      pagination,
    };
  },

  async getBySlug(slug) {
    return findMockOfferingBySlug(slug) ?? null;
  },
};
