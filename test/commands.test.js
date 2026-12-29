const test = require("node:test");
const assert = require("node:assert/strict");

const { runIpCommand } = require("../src/commands/ip");
const { runOpenCommand } = require("../src/commands/open");
const { runFlutterCommand } = require("../src/commands/flutter");
const { runConfigCommand } = require("../src/commands/config");
const { runMysqlCommand } = require("../src/commands/mysql");
const { runNodeToolCommand } = require("../src/commands/node-tools");
const { runXamppCommand } = require("../src/commands/xampp");
const { runProjectListCommand } = require("../src/commands/project-list");
const { ensureRepoGitUser } = require("../src/git");

test("ip command prints the detected address", () => {
  const originalLog = console.log;
  const output = [];
  console.log = (value) => output.push(value);

  try {
    runIpCommand(() => "192.168.1.20");
  } finally {
    console.log = originalLog;
  }

  assert.deepEqual(output, ["192.168.1.20"]);
});

test("open command forwards the supplied URL", () => {
  let openedUrl = "";
  runOpenCommand(["open", "https://example.com"], (url) => {
    openedUrl = url;
  });

  assert.equal(openedUrl, "https://example.com");
});

test("flutter command maps debug to flutter run --debug", async () => {
  let command;
  await runFlutterCommand(["flutter", "debug", "--device-id", "demo"], {
    runFlutterMenu: async () => {},
    runFlutterCommand: (args) => {
      command = args;
    },
    getFlutterSubcommands: () => [],
    printSuggestions: () => {},
  });

  assert.deepEqual(command, ["run", "--debug", "--device-id", "demo"]);
});

test("config command updates the automatic-update setting", async () => {
  let enabled;
  const handled = await runConfigCommand(["config", "auto-update", "enable"], {
    getUpdateCheckSetting: () => false,
    setUpdateCheckSetting: (value) => {
      enabled = value;
    },
    getConfigPath: () => "config.json",
  });

  assert.equal(handled, true);
  assert.equal(enabled, true);
});

test("mysql permission command selects the permission operation", async () => {
  let permissionCalled = false;
  let menuCalled = false;
  await runMysqlCommand(["mysql", "permissions"], {
    runMysqlPermission: () => {
      permissionCalled = true;
    },
    runMysqlMenu: async () => {
      menuCalled = true;
    },
  });

  assert.equal(permissionCalled, true);
  assert.equal(menuCalled, false);
});

test("node tool aliases map n to npm", () => {
  let call;
  runNodeToolCommand(["n", "install"], (tool, args) => {
    call = { tool, args };
  });

  assert.deepEqual(call, { tool: "npm", args: ["install"] });
});

test("xampp command maps xstop to the platform stop operation", async () => {
  let stopped = false;
  let stopOptions;
  await runXamppCommand(["xstop"], {
    runXamppStartByPlatform: () => {},
    runXamppStopByPlatform: async (options) => {
      stopped = true;
      stopOptions = options;
    },
    runXamppSwitch: async () => {},
    resolveXamppPhpIniPath: () => "",
    tryOpenInVsCode: () => {},
    runXamppProjects: async () => {},
  });

  assert.equal(stopped, true);
  assert.equal(stopOptions.killCodeFirst, true);
});

test("xampp switch forwards the requested version", async () => {
  let requestedVersion;
  await runXamppCommand(["xampp", "switch", "8.1"], {
    runXamppStartByPlatform: () => {},
    runXamppStopByPlatform: async () => {},
    runXamppSwitch: async (version) => {
      requestedVersion = version;
    },
    resolveXamppPhpIniPath: () => "",
    tryOpenInVsCode: () => {},
    runXamppProjects: async () => {},
  });

  assert.equal(requestedVersion, "8.1");
});

test("project selection does not start XAMPP for Laravel or PHP projects", async () => {
  const opened = [];
  let xamppStarted = false;

  await runProjectListCommand({
    getSavedProjects: () => [
      { path: "C:\\projects\\laravel-app", type: "laravel" },
      { path: "C:\\projects\\php-app", type: "php" },
    ],
    openProjectPicker: () => 0,
    prepareXamppForLaravelProject: async () => {
      xamppStarted = true;
    },
    tryOpenInVsCode: (projectPath) => opened.push(projectPath),
    isWindows: true,
  });

  assert.equal(xamppStarted, false);
  assert.deepEqual(opened, ["C:\\projects\\laravel-app"]);
});

test("repository Git user accepts a matching global user", async () => {
  const result = await ensureRepoGitUser(
    { name: "Repo User", email: "repo@example.com" },
    { getGlobalUser: () => ({ name: "repo user", email: "REPO@example.com" }) },
  );

  assert.equal(result, true);
});

test("repository Git user can update a mismatched global user", async () => {
  const updates = [];
  const result = await ensureRepoGitUser(
    { name: "Repo User", email: "repo@example.com" },
    {
      getGlobalUser: () => ({ name: "Other User", email: "other@example.com" }),
      askConfirmation: async () => true,
      setGlobalValue: (key, value) => updates.push([key, value]),
    },
  );

  assert.equal(result, true);
  assert.deepEqual(updates, [
    ["user.name", "Repo User"],
    ["user.email", "repo@example.com"],
  ]);
});

test("repository Git user cancels sync when mismatch is rejected", async () => {
  let changed = false;
  const result = await ensureRepoGitUser(
    { name: "Repo User", email: "repo@example.com" },
    {
      getGlobalUser: () => ({ name: "Other User", email: "other@example.com" }),
      askConfirmation: async () => false,
      setGlobalValue: () => {
        changed = true;
      },
    },
  );

  assert.equal(result, false);
  assert.equal(changed, false);
});
