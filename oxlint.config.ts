import {base} from "@d0paminedriven/oxlint"
import { defineConfig } from "oxlint";

export default defineConfig({
  ...base,   options: {
    typeAware: true,
    typeCheck: true,
    reportUnusedDisableDirectives: "warn",
    respectEslintDisableDirectives: true
  }})
