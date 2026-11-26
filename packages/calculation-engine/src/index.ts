import Decimal from "decimal.js";

export type DiscountInput = {
  purchaseAmount: string;
  percentage?: string;
  fixedAmount?: string;
  minimumTransaction?: string;
  maximumDiscount?: string;
};

export type DiscountResult = {
  eligible: boolean;
  discountAmount: string;
  reason?: string;
};

export function calculatePercentageDiscount(input: DiscountInput): DiscountResult {
  const purchase = new Decimal(input.purchaseAmount);

  if (purchase.isNegative()) {
    throw new Error("Purchase amount cannot be negative");
  }

  if (input.minimumTransaction && purchase.lessThan(input.minimumTransaction)) {
    return {
      eligible: false,
      discountAmount: "0.00",
      reason: "Minimum transaction amount not met"
    };
  }

  let discount = new Decimal(0);

  if (input.percentage) {
    discount = purchase.mul(input.percentage).div(100);
  } else if (input.fixedAmount) {
    discount = new Decimal(input.fixedAmount);
  }

  if (input.maximumDiscount) {
    discount = Decimal.min(discount, new Decimal(input.maximumDiscount));
  }

  discount = Decimal.min(discount, purchase);

  return {
    eligible: true,
    discountAmount: discount.toDecimalPlaces(2).toFixed(2)
  };
}
