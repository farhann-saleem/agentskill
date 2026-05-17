#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const readline = require("readline");

const PACKAGE_ROOT = path.resolve(__dirname, "..");
const TEMPLATE_ROOT = path.join(PACKAGE_ROOT, "templates", "repo");
const REGISTRY_ROOT = path.join(PACKAGE_ROOT, "registry");
const VERSION = require(path.join(PACKAGE_ROOT, "package.json")).version;

const MANAGED_DIRS = [
  ".kiro/skills",
  ".kiro/steering",
  ".kiro/agents",
  ".kiro/hooks",
  ".agentpack/memory",
  ".agentpack/registry",
  ".agentpack/sessions"
];

const COPY_SPECS = [
  { src: path.join(TEMPLATE_ROOT, ".kiro", "skills"), dest: ".kiro/skills", kind: "dir" },
  { src: path.join(TEMPLATE_ROOT, ".kiro", "steering"), dest: ".kiro/steering", kind: "dir" },
  { src: path.join(TEMPLATE_ROOT, ".kiro", "agents"), dest: ".kiro/agents", kind: "dir" },
  { src: path.join(TEMPLATE_ROOT, ".kiro", "hooks"), dest: ".kiro/hooks", kind: "dir" },
  { src: path.join(TEMPLATE_ROOT, ".agentpack", "memory"), dest: ".agentpack/memory", kind: "dir" },
  { src: path.join(TEMPLATE_ROOT, ".agentpack", "compact.md"), dest: ".agentpack/compact.md", kind: "file" },
  { src: path.join(TEMPLATE_ROOT, ".agentpack", "README.md"), dest: ".agentpack/README.md", kind: "file" },
  { src: path.join(TEMPLATE_ROOT, "AGENTPACK_README.md"), dest: "AGENTPACK_README.md", kind: "file" },
  { src: path.join(REGISTRY_ROOT, "skills.json"), dest: ".agentpack/registry/skills.json", kind: "file" },
  { src: path.join(REGISTRY_ROOT, "packs.json"), dest: ".agentpack/registry/packs.json", kind: "file" }
];

const REQUIRED_DOCTOR_PATHS = [
  ".kiro/skills/agentpack/SKILL.md",
  ".kiro/skills/product-designer/SKILL.md",
  ".kiro/skills/brainstorming/SKILL.md",
  ".kiro/skills/implementation-planner/SKILL.md",
  ".kiro/skills/sequential-thinking/SKILL.md",
  ".kiro/skills/frontend-taste/SKILL.md",
  ".kiro/skills/webapp-testing/SKILL.md",
  ".kiro/skills/session-memory/SKILL.md",
  ".kiro/skills/compact-context/SKILL.md",
  ".kiro/skills/security-review/SKILL.md",
  ".kiro/skills/graphql-review/SKILL.md",
  ".kiro/skills/architecture-review/SKILL.md",
  ".kiro/skills/skill-creator/SKILL.md",
  ".kiro/skills/caveman-token-compression/SKILL.md",
  ".kiro/steering/product-thinking.md",
  ".kiro/steering/planning-mode.md",
  ".kiro/steering/frontend-taste.md",
  ".kiro/steering/session-memory.md",
  ".kiro/steering/security-guardrails.md",
  ".kiro/steering/graphql-conventions.md",
  ".kiro/steering/architecture-principles.md",
  ".kiro/steering/response-compression.md",
  ".kiro/agents/product-designer-agent.md",
  ".kiro/agents/frontend-polish-agent.md",
  ".kiro/agents/security-reviewer-agent.md",
  ".kiro/agents/architecture-reviewer-agent.md",
  ".kiro/agents/hackathon-shipper-agent.md",
  ".kiro/hooks/README.md",
  ".kiro/hooks/pre-demo-test.md",
  ".kiro/hooks/security-review-before-final.md",
  ".kiro/hooks/session-memory-after-task.md",
  ".agentpack/registry/skills.json",
  ".agentpack/registry/packs.json",
  ".agentpack/memory/global.md",
  ".agentpack/memory/project.md",
  ".agentpack/memory/session.md",
  ".agentpack/memory/decisions.md",
  ".agentpack/memory/next-actions.md",
  ".agentpack/compact.md",
  ".agentpack/README.md",
  "AGENTPACK_README.md"
];

function printHelp() {
  console.log(`agentpack v${VERSION}

Install AgentPack once, then use /agentpack inside Kiro.
Built for vibe coders who want one installer command and one slash command.

Commands:
  agentpack install [--dry-run] [--force] [--target kiro]   Install into current repo
  agentpack list                                            List packs and skills
  agentpack status                                          Show install status
  agentpack doctor                                          Check required files
  agentpack uninstall --soft [--yes] [--dry-run]           Remove AgentPack-generated files
  agentpack --help

Examples:
  agentpack install
  agentpack install --dry-run
  agentpack doctor
  agentpack uninstall --soft
  npx github:farhann-saleem/agentskill install
  npx git+https://github.com/farhann-saleem/agentskill.git install

After install:
  Open Kiro in your repo.
  Run: /agentpack Build a beautiful marketplace for AI agent workflow packs
`);
}

function parseArgs(argv) {
  const args = argv.slice(2);
  const flags = {};
  const positionals = [];

  for (let i = 0; i < args.length; i += 1) {
    const value = args[i];
    if (value.startsWith("--")) {
      const [key, inline] = value.slice(2).split("=", 2);
      if (inline !== undefined) {
        flags[key] = inline;
        continue;
      }
      const next = args[i + 1];
      if (next && !next.startsWith("--") && key === "target") {
        flags[key] = next;
        i += 1;
      } else {
        flags[key] = true;
      }
    } else {
      positionals.push(value);
    }
  }

  return { positionals, flags };
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function fileExists(file) {
  try {
    fs.accessSync(file);
    return true;
  } catch {
    return false;
  }
}

function ensureDir(dir, dryRun, notes) {
  if (fileExists(dir)) {
    return;
  }
  notes.push(`mkdir ${dir}`);
  if (!dryRun) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function walkFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let files = [];
  for (const entry of entries) {
    const next = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(walkFiles(next));
    } else if (entry.isFile()) {
      files.push(next);
    }
  }
  return files;
}

function buildInstallOperations() {
  const operations = [];
  for (const spec of COPY_SPECS) {
    if (spec.kind === "file") {
      operations.push({
        src: spec.src,
        dest: spec.dest
      });
      continue;
    }

    const files = walkFiles(spec.src);
    for (const file of files) {
      const relative = path.relative(spec.src, file);
      operations.push({
        src: file,
        dest: path.join(spec.dest, relative)
      });
    }
  }

  return operations.sort((a, b) => a.dest.localeCompare(b.dest));
}

function writeFileFromTemplate(repoRoot, operation, options, results) {
  const target = path.join(repoRoot, operation.dest);
  const desired = fs.readFileSync(operation.src);
  const targetDir = path.dirname(target);

  ensureDir(targetDir, options.dryRun, results.notes);

  if (!fileExists(target)) {
    results.created += 1;
    results.files.push({ status: "create", path: operation.dest });
    if (!options.dryRun) {
      fs.writeFileSync(target, desired);
    }
    return;
  }

  const current = fs.readFileSync(target);
  if (Buffer.compare(current, desired) === 0) {
    results.unchanged += 1;
    results.files.push({ status: "unchanged", path: operation.dest });
    return;
  }

  if (!options.force) {
    results.skipped += 1;
    results.files.push({ status: "skip", path: operation.dest });
    return;
  }

  results.overwritten += 1;
  results.files.push({ status: "overwrite", path: operation.dest });
  if (!options.dryRun) {
    fs.writeFileSync(target, desired);
  }
}

function writeManifest(repoRoot, options, managedFiles, notes) {
  const manifestPath = path.join(repoRoot, ".agentpack", "install-manifest.json");
  ensureDir(path.dirname(manifestPath), options.dryRun, notes);
  const payload = {
    version: VERSION,
    installed_at: new Date().toISOString(),
    target: options.target,
    managed_files: managedFiles,
    managed_dirs: MANAGED_DIRS
  };
  if (!options.dryRun) {
    fs.writeFileSync(manifestPath, JSON.stringify(payload, null, 2) + "\n");
  }
}

function printInstallSummary(repoRoot, options, results) {
  console.log(`AgentPack install ${options.dryRun ? "dry-run" : "summary"} for ${repoRoot}`);
  console.log(`  created: ${results.created}`);
  console.log(`  overwritten: ${results.overwritten}`);
  console.log(`  unchanged: ${results.unchanged}`);
  console.log(`  skipped: ${results.skipped}`);
  console.log(`  target: ${options.target}`);
  if (results.notes.length > 0) {
    console.log("  directories:");
    for (const note of results.notes) {
      console.log(`    - ${note}`);
    }
  }
  console.log("  files:");
  for (const file of results.files) {
    console.log(`    - ${file.status}: ${file.path}`);
  }
  console.log("");
  console.log("Next:");
  console.log("  Open Kiro in this repo.");
  console.log("  Run: /agentpack <your prompt>");
}

function commandInstall(flags) {
  const options = {
    dryRun: Boolean(flags["dry-run"]),
    force: Boolean(flags.force),
    target: flags.target || "kiro"
  };

  if (options.target !== "kiro") {
    console.error(`Unsupported target: ${options.target}. Only "kiro" is available in this MVP.`);
    process.exit(1);
  }

  const repoRoot = process.cwd();
  const operations = buildInstallOperations();
  const managedFiles = operations.map((item) => item.dest).concat(".agentpack/install-manifest.json");

  const results = {
    created: 0,
    overwritten: 0,
    unchanged: 0,
    skipped: 0,
    files: [],
    notes: []
  };

  for (const dir of MANAGED_DIRS) {
    ensureDir(path.join(repoRoot, dir), options.dryRun, results.notes);
  }

  for (const operation of operations) {
    writeFileFromTemplate(repoRoot, operation, options, results);
  }

  writeManifest(repoRoot, options, managedFiles, results.notes);
  printInstallSummary(repoRoot, options, results);
}

function commandList() {
  const skills = readJson(path.join(REGISTRY_ROOT, "skills.json"));
  const packs = readJson(path.join(REGISTRY_ROOT, "packs.json"));

  console.log("AgentPack packs:");
  for (const pack of packs) {
    console.log(`- ${pack.name}: ${pack.description}`);
    for (const skill of pack.skills) {
      console.log(`    * ${skill}`);
    }
  }

  console.log("");
  console.log("AgentPack skills:");
  for (const skill of skills) {
    console.log(`- ${skill.name} [${skill.category}]`);
    console.log(`    ${skill.description}`);
  }
}

function commandStatus() {
  const repoRoot = process.cwd();
  const installed = fileExists(path.join(repoRoot, ".kiro", "skills", "agentpack", "SKILL.md"));
  const sessionsDir = path.join(repoRoot, ".agentpack", "sessions");
  let latestSession = "none";

  if (fileExists(sessionsDir)) {
    const sessions = fs.readdirSync(sessionsDir).filter((item) => {
      return fs.statSync(path.join(sessionsDir, item)).isDirectory();
    }).sort();
    if (sessions.length > 0) {
      latestSession = sessions[sessions.length - 1];
    }
  }

  console.log(`installed: ${installed ? "yes" : "no"}`);
  console.log(`repo: ${repoRoot}`);
  console.log(`latest session: ${latestSession}`);
  console.log(`slash command: ${installed ? "/agentpack <prompt>" : "not installed"}`);
}

function commandDoctor() {
  const repoRoot = process.cwd();
  let ok = true;

  console.log(`AgentPack doctor for ${repoRoot}`);
  for (const relative of REQUIRED_DOCTOR_PATHS) {
    const exists = fileExists(path.join(repoRoot, relative));
    console.log(`- ${exists ? "ok" : "missing"}: ${relative}`);
    if (!exists) {
      ok = false;
    }
  }

  process.exit(ok ? 0 : 1);
}

function removeFileIfExists(file, dryRun) {
  if (!fileExists(file)) {
    return false;
  }
  if (!dryRun) {
    fs.rmSync(file, { force: true });
  }
  return true;
}

function removeEmptyParents(base, relativePath, dryRun) {
  let current = path.dirname(path.join(base, relativePath));
  while (current.startsWith(base) && current !== base) {
    if (!fileExists(current)) {
      current = path.dirname(current);
      continue;
    }
    const entries = fs.readdirSync(current);
    if (entries.length > 0) {
      break;
    }
    if (!dryRun) {
      fs.rmdirSync(current);
    }
    current = path.dirname(current);
  }
}

async function confirmUninstall() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  const answer = await new Promise((resolve) => {
    rl.question("Remove AgentPack-generated files from this repo? Type 'yes' to continue: ", resolve);
  });
  rl.close();
  return answer.trim().toLowerCase() === "yes";
}

async function commandUninstall(flags) {
  if (!flags.soft) {
    console.error("Only soft uninstall is implemented. Use: agentpack uninstall --soft");
    process.exit(1);
  }

  const repoRoot = process.cwd();
  const dryRun = Boolean(flags["dry-run"]);
  const yes = Boolean(flags.yes);
  const manifestPath = path.join(repoRoot, ".agentpack", "install-manifest.json");
  let managedFiles;

  if (fileExists(manifestPath)) {
    managedFiles = readJson(manifestPath).managed_files || [];
  } else {
    managedFiles = buildInstallOperations().map((item) => item.dest).concat(".agentpack/install-manifest.json");
  }

  if (!yes) {
    const confirmed = await confirmUninstall();
    if (!confirmed) {
      console.log("Uninstall cancelled.");
      return;
    }
  }

  let removed = 0;
  console.log(`AgentPack uninstall ${dryRun ? "dry-run" : "summary"} for ${repoRoot}`);
  for (const relative of managedFiles.sort().reverse()) {
    const absolute = path.join(repoRoot, relative);
    if (removeFileIfExists(absolute, dryRun)) {
      removed += 1;
      console.log(`- remove: ${relative}`);
      removeEmptyParents(repoRoot, relative, dryRun);
    }
  }

  for (const dir of MANAGED_DIRS.sort().reverse()) {
    const absolute = path.join(repoRoot, dir);
    if (fileExists(absolute) && fs.readdirSync(absolute).length === 0) {
      if (!dryRun) {
        fs.rmdirSync(absolute);
      }
      console.log(`- rmdir: ${dir}`);
    }
  }

  console.log(`removed: ${removed}`);
}

async function main() {
  const { positionals, flags } = parseArgs(process.argv);
  const command = positionals[0];

  if (!command || command === "--help" || command === "help" || flags.help) {
    printHelp();
    return;
  }

  if (command === "install") {
    commandInstall(flags);
    return;
  }

  if (command === "list") {
    commandList();
    return;
  }

  if (command === "status") {
    commandStatus();
    return;
  }

  if (command === "doctor") {
    commandDoctor();
    return;
  }

  if (command === "uninstall") {
    await commandUninstall(flags);
    return;
  }

  console.error(`Unknown command: ${command}`);
  printHelp();
  process.exit(1);
}

main().catch((error) => {
  console.error(error && error.message ? error.message : String(error));
  process.exit(1);
});
