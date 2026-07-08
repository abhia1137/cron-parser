import { formatOutput } from "../utils/formatOutput";
import { parseCronExpression } from "../utils/parseCronExpression";

describe("Cron Parser Tests", () => {
    // Test cases for parseCronExpression
    describe("parseCronExpression", () => {
        test("full cron parsing", () => {
            const result = parseCronExpression("*/15 0 1,15 * 1-5 /usr/bin/find");
            expect(result.minute).toEqual([0, 15, 30, 45]);
            expect(result.hour).toEqual([0]);
            expect(result.dayOfMonth).toEqual([1, 15]);
            expect(result.month).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
            expect(result.dayOfWeek).toEqual([1, 2, 3, 4, 5]);
            expect(result.command).toEqual("/usr/bin/find");
        });

        test("invalid cron format (missing fields)", () => {
            expect(() => parseCronExpression("*/15 0 1,15 *")).toThrow("Invalid cron expression");
        });

        test("invalid cron format (extra fields)", () => {
            expect(() => parseCronExpression("*/15 0 1,15 * 1-5 /usr/bin/find extra")).toThrow("Invalid cron expression");
        });

        test("invalid hour field (24)", () => {
            expect(() => parseCronExpression("*/15 24 1,15 * 1-5 /usr/bin/find")).toThrow("Value out of range");
        });

        test("invalid day of month field (0)", () => {
            expect(() => parseCronExpression("*/15 0 0 * 1-5 /usr/bin/find")).toThrow("Value out of range");
        });

        test("invalid month field (13)", () => {
            expect(() => parseCronExpression("*/15 0 1,15 13 1-5 /usr/bin/find")).toThrow("Value out of range");
        });

        test("invalid day of week field (7)", () => {
            expect(() => parseCronExpression("*/15 0 1,15 * 7 /usr/bin/find")).toThrow("Value out of range");
        });
    });
    
    // Test cases for formatOutput
    describe("formatOutput", () => {
        test("correct formatting", () => {
            const parsedData = {
                minute: [0, 15, 30, 45],
                hour: [0],
                dayOfMonth: [1, 15],
                month: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
                dayOfWeek: [1, 2, 3, 4, 5],
                command: "/usr/bin/find",
            };
            const expectedOutput =
                "minute        0 15 30 45\n" +
                "hour          0\n" +
                "day of month  1 15\n" +
                "month         1 2 3 4 5 6 7 8 9 10 11 12\n" +
                "day of week   1 2 3 4 5\n" +
                "command       /usr/bin/find\n";
            
            expect(formatOutput(parsedData)).toBe(expectedOutput);
        });

        test("empty values", () => {
            const parsedData = {
                minute: [],
                hour: [],
                dayOfMonth: [],
                month: [],
                dayOfWeek: [],
                command: "",
            };
            const expectedOutput =
                "minute        \n" +
                "hour          \n" +
                "day of month  \n" +
                "month         \n" +
                "day of week   \n" +
                "command       \n";
            expect(formatOutput(parsedData)).toBe(expectedOutput);
        });
    });
});