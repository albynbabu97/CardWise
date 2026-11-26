/**
 * Worker bootstrap placeholder.
 * Next implementation: authenticated cloud job claiming and lease heartbeats.
 * Never publish extracted offers directly from this process.
 */
async function main() {
  console.log("CardWise ingestion worker scaffold started.");
  console.log("Configure cloud worker credentials before enabling job polling.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
