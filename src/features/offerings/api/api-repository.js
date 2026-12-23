
import "server-only";

export const apiOfferingsRepository = {
  async getAll(filters = {}) {
    throw new Error(
      "Offerings API repository is not configured yet."
    );
  },

  async getBySlug(slug) {
    throw new Error(
      "Offering details API is not configured yet."
    );
  },
};
