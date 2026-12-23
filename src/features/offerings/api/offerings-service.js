
import "server-only";

import { mockOfferingsRepository } from "./mock-repository";
import { apiOfferingsRepository } from "./api-repository";

import {
  adaptOfferingList,
} from "../adapters/offering-list-adapter";

import {
  adaptOfferingDetail,
} from "../adapters/offering-detail-adapter";

import { validateOfferingDetails } from
  "../contracts/offering-validation";


const repositories = {
  mock: mockOfferingsRepository,
  api: apiOfferingsRepository,
};

function getRepository() {
  const source = process.env.JARY_DATA_SOURCE ?? "mock";
  const repository = repositories[source];

  if (!repository) {
    throw new Error(
      `Unsupported offerings data source: ${source}`
    );
  }

  return repository;
}

export async function getOfferings(filters = {}) {
  const result = await getRepository().getAll(filters);

  return {
    data: adaptOfferingList(result.data),

    counts: result.counts,
    activeType: result.activeType,
    pagination: result.pagination,
  };
}


export async function getOfferingBySlug(slug) {
  if (!slug || typeof slug !== "string") {
    return null;
  }

  const rawOffering =
    await getRepository().getBySlug(slug);

  if (!rawOffering) {
    return null;
  }

  const offering = adaptOfferingDetail(rawOffering);

  const validation = validateOfferingDetails(offering);

  if (!validation.valid) {
    throw new Error(
      `Invalid offering contract (${slug}): ` +
      validation.errors.join(", ")
    );
  }

  return offering;
}

