import { analizeVariance } from "./analyzeVariance";
import type { ItemData } from "@/types";

// base data
const baseItem: ItemData = {
  id: 1,
  sku: "A00001",
  name: "example",
  soh: 12,
  price: 12000,
  actualCount: 12,
  stockControl: false,
  itemMovement: false,
};
describe("analizeVariance", () => {
  it("zero stock", () => {
    // Arrange: serve data
    const item = { ...baseItem, actualCount: 0, soh: 0 };

    // Act: run function
    const result = analizeVariance(item);

    // Assert: validate result
    expect(result.variance).toBe(0);
    expect(result.status).toBe("");
    expect(result.reasons).toEqual([]);
  });

  it("stock matches actual count", () => {
    // Arrange: serve data
    const item = { ...baseItem };

    // Act: run function
    const result = analizeVariance(item);

    // Assert: validate result
    expect(result.variance).toBe(0);
    expect(result.status).toBe("Stock matches actual count. Inventory is accurate");
    expect(result.reasons).toEqual([]);
  });
  it("actual count less than stock on hand", () => {
    // Arrange: serve data
    const item = { ...baseItem, actualCount: 11 };

    // Act: run function
    const result = analizeVariance(item);

    // Assert: validate result
    expect(result.variance).toBe(-1);
    expect(result.status).toBe("Actual count less than stock on hand. Further Investigation needed!");
    expect(result.reasons).toEqual([]);
  });
  it("actual count more than stock on hand", () => {
    // Arrange: serve data
    const item = { ...baseItem, actualCount: 13 };

    // Act: run function
    const result = analizeVariance(item);

    // Assert: validate result
    expect(result.variance).toBe(1);
    expect(result.status).toBe("Actual count more than stock on hand. Further Investigation needed!");
    expect(result.reasons).toEqual([]);
  });
  it("actual count less than stock on hand, not scanned", () => {
    // Arrange: serve data
    const item = { ...baseItem, actualCount: 0, soh: 1 };

    // Act: run function
    const result = analizeVariance(item);

    // Assert: validate result
    expect(result.variance).toBe(-1);
    expect(result.status).toBe("Actual count less than stock on hand. Further Investigation needed!");
    expect(result.reasons).toEqual(["Item not scanned!"]);
  });
  // abnormal limit
  it.each([
    [8, []],
    [7, ["Abnormal Variance!"]],
  ])("actualCount %i", (actualCount, expected) => {
    const result = analizeVariance({ ...baseItem, actualCount });
    expect(result.reasons).toEqual(expected);
  });

  it("actual count more than stock on hand, abnormal", () => {
    // Arrange: serve data
    const item = { ...baseItem, actualCount: 2, soh: -5 };

    // Act: run function
    const result = analizeVariance(item);

    // Assert: validate result
    expect(result.variance).toBe(7);
    expect(result.status).toBe("Actual count more than stock on hand. Further Investigation needed!");
    expect(result.reasons).toEqual(["Abnormal Variance!"]);
  });

  it("actual count less than stock on hand, not scanned, abnormal var", () => {
    // Arrange: serve data
    const item = { ...baseItem, actualCount: 0 };

    // Act: run function
    const result = analizeVariance(item);

    // Assert: validate result
    expect(result.variance).toBe(-12);
    expect(result.status).toBe("Actual count less than stock on hand. Further Investigation needed!");
    expect(result.reasons).toEqual(["Item not scanned!", "Abnormal Variance!"]);
  });

  //   High value limit
  it.each([
    [29999, []],
    [30000, ["High Value Variance!"]],
  ])("price %i", (price, expected) => {
    const result = analizeVariance({ ...baseItem, actualCount: 11, price });
    expect(result.reasons).toEqual(expected);
  });

  it("actual count less than stock on hand, not scanned, high value, abnormal var", () => {
    // Arrange: serve data
    const item = { ...baseItem, actualCount: 0, price: 31000 };

    // Act: run function
    const result = analizeVariance(item);

    // Assert: validate result
    expect(result.variance).toBe(-12);
    expect(result.status).toBe("Actual count less than stock on hand. Further Investigation needed!");
    expect(result.reasons).toEqual(["Item not scanned!", "High Value Variance!", "Abnormal Variance!"]);
  });
  it("actual count less than stock on hand, stock control", () => {
    // Arrange: serve data
    const item = { ...baseItem, actualCount: 11, stockControl: true };

    // Act: run function
    const result = analizeVariance(item);

    // Assert: validate result
    expect(result.variance).toBe(-1);
    expect(result.status).toBe("Actual count less than stock on hand. Further Investigation needed!");
    expect(result.reasons).toEqual(["Item Stock Control!"]);
  });
  it("actual count less than stock on hand, dead moving", () => {
    // Arrange: serve data
    const item = { ...baseItem, actualCount: 11, itemMovement: true };

    // Act: run function
    const result = analizeVariance(item);

    // Assert: validate result
    expect(result.variance).toBe(-1);
    expect(result.status).toBe("Actual count less than stock on hand. Further Investigation needed!");
    expect(result.reasons).toEqual(["Item Slow & Dead Moving!"]);
  });
});
