import fsAsync from "fs/promises";
import fsSync from "node:fs";
import { relative } from "node:path";
import type {
  AppendFileOpts,
  AppendFileSyncOpts,
  WriteableDataType,
  WriteFileAsyncOptions,
  WriteStreamOptions
} from "@/types/index.ts";
import { FsSize } from "@/fs-size/index.ts";
import { asciiEpimer, isValidSymbol } from "@d0paminedriven/type-utils";

export class FsCore extends FsSize {
  constructor(public cwd: string) {
    super((cwd ??= process.cwd()));
  }

  public withWs<const T extends string>(
    path: T,
    data: WriteableDataType,
    options?: WriteStreamOptions
  ) {
    try {
      if (/\//g.test(path) === true) {
        return this.generateDirIfDNE(this.pathHandler(path), {
          recursive: true
        });
      } else return path;
    } catch (error) {
      console.error(
        `[withWs error]: `.concat(
          typeof error === "string" ? error : JSON.stringify(error, null, 2)
        )
      );
    } finally {
      return fsSync
        .createWriteStream(
          relative(this.cwd ?? process.cwd(), path),
          typeof options !== "undefined"
            ? typeof options === "object"
              ? options
              : options
            : { autoClose: true }
        )
        .write(data);
    }
  }
  public async withWsAsync<const T extends string>(
    path: T,
    data: WriteableDataType,
    options?: WriteStreamOptions
  ) {
    try {
      if (/\//g.test(path) === true) {
        return this.generateDirIfDNE(this.pathHandler(path), {
          recursive: true
        });
      } else return path;
    } catch (error) {
      console.error(
        `[withWs error]: `.concat(
          typeof error === "string" ? error : JSON.stringify(error, null, 2)
        )
      );
    } finally {
      return fsSync
        .createWriteStream(
          relative(this.cwd ?? process.cwd(), path),
          typeof options !== "undefined"
            ? typeof options === "object"
              ? options
              : options
            : { autoClose: true }
        )
        .write(data);
    }
  }

  public writeFileAsync = async <const T extends string>(
    path: T,
    data:
      | string
      | NodeJS.ArrayBufferView
      | Iterable<string | NodeJS.ArrayBufferView>
      | AsyncIterable<string | NodeJS.ArrayBufferView>,
    options: WriteFileAsyncOptions = {}
  ) => {
    try {
      if (/\//g.test(path) === true)
        return this.generateDirIfDNE(this.pathHandler(path), {
          recursive: true
        });
      else return path;
    } catch (error) {
      console.error(
        `[writeFileAsync error]: `.concat(
          error instanceof Error
            ? error.message
            : typeof error === "string"
              ? error
              : JSON.stringify(error, null, 2)
        )
      );
    } finally {
      return fsAsync.writeFile(relative(this.cwd, path), data, options);
    }
  };
  public readDotEnv(
    file: string | readonly string[],
    toObj: true,
    verbose: false
  ): {
    [k: string]: string;
  };
  public readDotEnv(
    file: string | readonly string[],
    toObj: false,
    verbose: boolean
  ): [string, string][];
  public readDotEnv<const T extends boolean = false>(
    file: string | readonly string[],
    toObj = false as T,
    verbose = false
  ) {
    if (!this.exists(file)) {
      throw new Error(`no .env found`);
    }
    const lines = this.fileToBuffer(file)
      .toString("utf-8")
      .split("\n")
      .filter(line => !line.startsWith("#"))
      .filter(line => line.length > 1)
      .filter(line => line.lastIndexOf("=") !== -1);
    const env = new Map<string, string>();
    for (const line of lines) {
      let at = 0;
      for (const [i, sym] of line.split("").entries()) {
        if (!isValidSymbol(sym)) continue;
        if (asciiEpimer(sym) === 61) {
          at = i;
        }
      }

      const [key, value] = [line.slice(0, at), line.slice(at + 1)];
      if (verbose) console.log({ key, value });
      env.set(key, /^(["']).*\1$/.test(value) ? value.slice(1, -1) : value);
    }
    return toObj
      ? Object.fromEntries(Array.from(env))
      : Array.from(env).map(t => t);
  }
  public append<const T extends string>(
    path: T,
    data: string | Uint8Array,
    opts: AppendFileSyncOpts = {}
  ) {
    if (/\//.test(path))
      this.generateDirIfDNE(this.pathHandler(path), { recursive: true });
    fsSync.appendFileSync(relative(this.cwd, path), data, opts);
  }

  public async appendAsync<const T extends string>(
    path: T,
    data:
      | string
      | NodeJS.ArrayBufferView
      | Iterable<string | NodeJS.ArrayBufferView>
      | AsyncIterable<string | NodeJS.ArrayBufferView>,
    opts: AppendFileOpts = {}
  ) {
    if (/\//.test(path))
      this.generateDirIfDNE(this.pathHandler(path), { recursive: true });
    await fsAsync.appendFile(relative(this.cwd, path), data, opts);
  }

  public appendLine<const T extends string>(
    path: T,
    line: string,
    opts?: AppendFileSyncOpts
  ) {
    this.append(
      path,
      line.endsWith(this.eol) ? line : `${line}${this.eol}`,
      opts
    );
  }
}
