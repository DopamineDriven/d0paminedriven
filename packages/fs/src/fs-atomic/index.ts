import { execSync } from "node:child_process";
import fsSync from "node:fs";
import fsAsync from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import type {
  ExecuteCommandProps,
  MkDirSyncOptions,
  NoParamCallback,
  ReadDirOptions,
  ReadFileAsyncOptions,
  RmOptions
} from "@/types/index.ts";
import { FsBase } from "@/fs-base/index.ts";

export class FsAtomic extends FsBase {
  constructor(public cwd: string) {
    super((cwd ??= process.cwd()));
  }

  public executeCommand = <const T extends string>({
    command,
    ...options
  }: ExecuteCommandProps<T>) => Buffer.from(execSync(command, { ...options }));

  public mkdirSync<const T extends string | readonly string[] = string>(
    path: T,
    options: MkDirSyncOptions = { mode: 0o777, recursive: true }
  ) {
    if (typeof path !== "string") {
      return fsSync.mkdirSync(this.absPath(path), options);
    } else return fsSync.mkdirSync(this.relPath(path), options);
  }

  public mkdirSyncAbs<const T extends readonly string[] = readonly string[]>(
    path: T,
    options: MkDirSyncOptions = { mode: 0o777, recursive: true }
  ) {
    return fsSync.mkdirSync(this.absPath(path), options);
  }

  public generateDirIfDNE<const T extends string | readonly string[] = string>(
    path: T,
    options: MkDirSyncOptions = { mode: 0o777, recursive: true }
  ) {
    if (this.exists(path)) return;
    else {
      return this.mkdirSync(path, options);
    }
  }
  /** string for relative, string[] for absolute; defaults to relative */
  public fileToBuffer<const T extends string | readonly string[] = string>(
    path: T,
    opts?: fsSync.ReadFileSyncOptionsWithBuffer<
      NodeJS.ArrayBufferView<ArrayBufferLike>
    > | null
  ) {
    if (typeof path !== "string") {
      return fsSync.readFileSync(this.absPath(path), opts);
    } else return fsSync.readFileSync(this.relPath(path), opts);
  }
  public async fileToBufferAsync<
    const T extends string | readonly string[] = string
  >(path: T, opts?: ReadFileAsyncOptions) {
    if (typeof path !== "string") {
      return await fsAsync.readFile(this.absPath(path), opts ?? null);
    }
    return await fsAsync.readFile(relative(this.cwd, path), opts ?? null);
  }

  public dirContainsDir<
    const From extends string | readonly string[] = string,
    const To extends string = string
  >(readDir: From, targetDir: To, options?: ReadDirOptions) {
    return this.readDir(readDir, options)
      .filter(t => t.split(".").length === 1)
      .includes(targetDir);
  }

  public rmFile<const FP extends string | readonly string[] = string>(
    filePath: FP,
    options: RmOptions = {
      force: true,
      maxRetries: 0,
      recursive: true,
      retryDelay: 100
    }
  ) {
    if (this.exists(filePath)) {
      if (typeof filePath !=="string") {
        if (this.isRootPathTargeted(this.absPath(filePath))) {
          fsSync.rmSync(this.absPath(filePath), options);
        } else {
          fsSync.rmSync(this.absPath(filePath), options);
        }
      } else {
      if (this.isRootPathTargeted(filePath)) {
        fsSync.rmSync(resolve(join(this.cwd, filePath)), options);
      } else fsSync.rmSync(resolve(this.cwd, filePath), options);
    }} else return;
  }
  /**
   * Removes files and directories (modeled on the standard POSIX `rm` utility).
   * To get a behavior similar to the `rm -rf` Unix command, use options `{ recursive: true, force: true }`.
   * @return Fulfills with `undefined` upon success.
   */
  public async rmdir<const D extends string>(
    dir: D,
    options: RmOptions = {
      maxRetries: 0,
      retryDelay: 100,
      recursive: true,
      force: true
    }
  ) {
    const resolved = relative(this.cwd, dir);

    if (this.exists(dir)) {
      return await fsAsync.rm(relative(this.cwd, dir), options);
    } else {
      // Either doesn't exist or is not a directory
      throw new Error(`directory ${resolved} does not exist`);
    }
  }

  public rmDirSync<const D extends string>(
    dir: D,
    options: RmOptions = {
      force: true,
      recursive: true,
      maxRetries: 0,
      retryDelay: 100
    },
    callback: NoParamCallback = err =>
      err?.message
        ? console.error(err.message)
        : console.error(`directory ${dir} does not exist`)
  ) {
    const resolved = resolve(this.cwd, dir);
    if (this.exists(dir)) {
      return fsSync.rm(resolved, options, callback);
    } else {
      throw new Error(`directory ${resolved} does not exist`);
    }
  }

  public existsTmp(path: string) {
    return this.exists(resolve(this.tmpDir, path));
  }

  public mkdirTmp(
    path: string,
    options: MkDirSyncOptions = { mode: 0o777, recursive: true }
  ) {
    return this.mkdirSync(resolve(this.tmpDir, path), options);
  }

  public generateDirIfDNETmp<const T extends string>(
    path: T,
    options?: MkDirSyncOptions
  ) {
    if (this.existsTmp(path)) return;
    else {
      return this.mkdirTmp(path, options);
    }
  }
  public rmTmpFile<const V extends string>(filename: V) {
    const tmpPath = resolve(this.tmpDir, filename);

    this.rmFile(tmpPath);
  }
}
