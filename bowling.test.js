const { score } = require("./bowling");

describe("bowling", () => {
  describe("basic scoring", () => {
    test("single frame", () => {
      expect(score([2, 3])).toBe(5);
    });

    test("multiple plain frames", () => {
      expect(score([1, 2, 3, 4])).toBe(10);
    });

    test("full game with no spares or strikes", () => {
      expect(
        score([1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2]),
      ).toBe(30);
    });

    test("gutter game scores zero", () => {
      expect(score(new Array(20).fill(0))).toBe(0);
    });
  });

  describe("spares", () => {
    test("spare is followed by bonus of next bowl", () => {
      // frame 1: 5+5 (spare), frame 2: 3+1 → 10+3 + 4 = 17
      expect(score([5, 5, 3, 1, ...new Array(16).fill(0)])).toBe(17);
    });

    test("spare in last frame allows one bonus bowl", () => {
      expect(score([...new Array(18).fill(0), 5, 5, 3])).toBe(13);
    });

    test("multiple spares", () => {
      // frame 1: 5+5 (spare), bonus 3 → 13
      // frame 2: 3+7 (spare), bonus 2 → 12
      // frame 3: 2+0 → 2
      expect(score([5, 5, 3, 7, 2, 0, ...new Array(14).fill(0)])).toBe(27);
    });

    test("spare bonus only applies to next single bowl, not the whole frame", () => {
      // frame 1: 4+6 spare, next bowl is 2 → 12
      // frame 2: 2+3 → 5
      expect(score([4, 6, 2, 3, ...new Array(16).fill(0)])).toBe(17);
    });
  });

  describe("strikes", () => {
    test("strike is followed by bonus of next two bowls", () => {
      // frame 1: 10 (strike), bonus 3+4 → 17
      // frame 2: 3+4 → 7
      expect(score([10, 3, 4, ...new Array(16).fill(0)])).toBe(24);
    });

    test("strike in last frame allows two bonus bowls", () => {
      expect(score([...new Array(18).fill(0), 10, 3, 4])).toBe(17);
    });

    test("two consecutive strikes", () => {
      // frame 1: 10, bonus 10+3 → 23
      // frame 2: 10, bonus 3+2 → 15
      // frame 3: 3+2 → 5
      expect(score([10, 10, 3, 2, ...new Array(14).fill(0)])).toBe(43);
    });

    test("three consecutive strikes (turkey)", () => {
      // frame 1: 10, bonus 10+10 → 30
      // frame 2: 10, bonus 10+0 → 20
      // frame 3: 10, bonus 0+0 → 10
      expect(score([10, 10, 10, ...new Array(14).fill(0)])).toBe(60);
    });

    test("strike followed by spare", () => {
      // frame 1: 10, bonus 5+5 → 20
      // frame 2: 5+5 spare, bonus 2 → 12
      // frame 3: 2+0 → 2
      expect(score([10, 5, 5, 2, 0, ...new Array(14).fill(0)])).toBe(34);
    });
  });

  describe("perfect game", () => {
    test("twelve strikes scores 300", () => {
      expect(score([10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10])).toBe(300);
    });
  });

  describe("partial games", () => {
    test("single bowl", () => {
      expect(score([5])).toBe(5);
    });

    test("one complete frame and one partial", () => {
      expect(score([2, 3, 4])).toBe(9);
    });

    test("spare with no bonus bowl yet scores just 10", () => {
      expect(score([5, 5])).toBe(10);
    });

    test("strike with no bonus bowls yet scores just 10", () => {
      expect(score([10])).toBe(10);
    });

    test("strike with one bonus bowl treats missing second bonus as 0", () => {
      // frame 1: 10 + 3 + 0 = 13, frame 2: 3 + 0 = 3 → total 16
      expect(score([10, 3])).toBe(16);
    });

    test("two strikes with no further bowls", () => {
      // frame 1: 10 + bonus(10 + 0) = 20, frame 2: 10 + 0 + 0 = 10
      expect(score([10, 10])).toBe(30);
    });

    test("empty array scores zero", () => {
      expect(score([])).toBe(0);
    });
  });

  describe("edge cases", () => {
    test("all fives (all spares) scores 150", () => {
      // Each frame: 5+5 spare, next bowl 5 → 15 per frame for 10 frames, plus bonus bowl
      expect(
        score([5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5]),
      ).toBe(150);
    });

    test("spare in tenth frame with max bonus", () => {
      expect(score([...new Array(18).fill(0), 7, 3, 10])).toBe(20);
    });

    test("strike in tenth frame with spare as bonus", () => {
      expect(score([...new Array(18).fill(0), 10, 5, 5])).toBe(20);
    });
  });
});
