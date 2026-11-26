import { calculatePercentageDiscount } from "./index";

describe("calculatePercentageDiscount", () => {
  it("applies a maximum discount cap", () => {
    expect(calculatePercentageDiscount({
      purchaseAmount: "20000",
      percentage: "10",
      maximumDiscount: "1000"
    })).toEqual({
      eligible: true,
      discountAmount: "1000.00"
    });
  });

  it("rejects purchases below the minimum", () => {
    expect(calculatePercentageDiscount({
      purchaseAmount: "4999",
      percentage: "10",
      minimumTransaction: "5000"
    })).toEqual({
      eligible: false,
      discountAmount: "0.00",
      reason: "Minimum transaction amount not met"
    });
  });
});
