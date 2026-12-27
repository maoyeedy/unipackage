#!/usr/bin/env node
import { version } from "../../../package.json";
import { runCli } from "../dist/cli.js";

process.exitCode = await runCli(process.argv.slice(2), undefined, version);
