export default function createScenario({
  assertFileContains,
  createPairedAnalysis,
  path,
  pause,
  runVSCodeCommand,
  updatePairedPythonInput,
}) {
  return {
    recordingFile: "overwrite-from-current-file.webm",

    async prepareWorkspace({ workspaceDirectory, config }) {
      const pair = await createPairedAnalysis(
        workspaceDirectory,
        config.pythonPath,
      );
      await pause(1_100);
      await updatePairedPythonInput(pair.pythonFile);
      return pair.pythonFile;
    },

    async run({ page }) {
      await pause(4_000);
      await runVSCodeCommand(
        page,
        "JotebookSync: Overwrite Paired Files from This File",
      );
      await pause(4_000);
    },

    async verify({ workspaceDirectory }) {
      await assertFileContains({
        filePath: path.join(workspaceDirectory, "analysis.md"),
        expectedText: "190, 220",
      });
      await assertFileContains({
        filePath: path.join(workspaceDirectory, "analysis.ipynb"),
        expectedText: "220",
      });
    },
  };
}
