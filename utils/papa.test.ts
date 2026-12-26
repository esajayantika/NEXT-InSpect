import Papa from "papaparse";
import { papaPa } from "@/utils/papaPa";

describe("papaPa", () => {
  // mengembalikan kembali mock setelah dipakai
  afterEach(() => {
    jest.restoreAllMocks();
  });

  // Test import url demo
  it("URL Demo", (done) => {
    // Arrange
    const url = "/data/ALL_FINAL_SO_REGULER_CG20_DEMO_DATA.csv";
    jest.spyOn(Papa, "parse").mockImplementation((_source: any, config: any) => {
      // simulasi hasil parsing
      config.complete({
        data: [["11098725", "8999898962564", "DIAMOND CHOCOLATE 200 ML", "1", "1", "0"]],
        errors: [],
      });
      return undefined as any;
    });

    // Act
    papaPa(
      url,
      (rows) => {
        // Assert hasil dari callback
        expect(Papa.parse).toHaveBeenCalledWith(url, expect.objectContaining({ download: true }));

        expect(rows).toEqual([
          {
            sku: "11098725",
            upc: "8999898962564",
            name: "DIAMOND CHOCOLATE 200 ML",
            soh: 1,
            actualCount: 1,
            variance: 0,
          },
        ]);
        done();
      },
      (msg) => {
        // if error, test filed with messages
        done(msg);
      },
    );
  });

  // test import file
  it("Import file - recive and normalization", (done) => {
    // Arrange
    const file = new File(["A00001,98776600937,example,12,12,0\n"], "demo.csv", { type: "text/csv" });

    // Act
    papaPa(
      file,
      (rows) => {
        try {
          // Assert
          expect(rows).toEqual([
            {
              sku: "A00001",
              upc: "98776600937",
              name: "example",
              soh: 12,
              actualCount: 12,
              variance: 0,
            },
          ]);
          done();
        } catch (e) {
          done(e);
        }
      },
      (msg) => done(msg),
    );
  });

  //   Test error column
  it.each([
    ["Incomplete column", "A00001,98776600937,example,12,12"],
    ["empty sku value", ",98776600937,example,12,12,0"],
    ["empty upc value", "A00001,,example,12,12,0"],
    ["empty name value", "A00001,98776600937,,12,12,0"],
    ["empty soh value", "A00001,98776600937,example,,12,0"],
    ["empty actualCount value", "A00001,98776600937,example,12,,0"],
    ["empty variance value", "A00001,98776600937,example,12,12,"],
    ["soh is not number", "A00001,98776600937,example,abc,12,0"],
    ["actualCount is not number", "A00001,98776600937,example,12,abc,0"],
    ["variance is not number", "A00001,98776600937,example,12,12,abc"],
  ])("Error CSV - %s", async (_label, data) => {
    // Arrange
    const file = new File([data + "\n"], "demo.csv", { type: "text/csv" });

    // Act
    const msg = await new Promise<string>((resolve, reject) => {
      papaPa(file, () => reject("must be error"), resolve);
    });
    // Assert
    expect(msg).toBe("Invalid CSV - expected columns: sku, upc, name, soh, actualCount, variance");
  });
});
