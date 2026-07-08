import { formatOutput } from "../utils/formatOutput";
import { parseCronExpression } from "../utils/parseCronExpression";
import { validateCronExpression } from "../utils/validate";

// CLI Execution
if (require.main === module) {
  const cronExpression = process.argv.slice(2).join(" ");

  if (!cronExpression) {
    console.error("❌ Error: No cron expression provided.");
    console.error("Usage: node cronParser.js '<cron_expression>'");
    process.exit(1);
  }

  try {
    console.log("🔍 Parsing cron expression:", cronExpression);

    const isInputValid = validateCronExpression(cronExpression);

    if (!isInputValid) {
      console.log("❌ Invalid cron expression");
    }
    if (isInputValid) {
      const parsedCron = parseCronExpression(cronExpression);

      if (!parsedCron || typeof parsedCron !== "object") {
        throw new Error("Invalid cron expression format.");
      }

      console.log("✅ Successfully parsed cron expression.");
      console.log(formatOutput(parsedCron));
    }
  } catch (error: any) {
    console.error("❌ Error while processing cron expression:");
    console.error(
      error instanceof Error ? error.message : "Unknown error occurred."
    );
    process.exit(1);
  }
}
