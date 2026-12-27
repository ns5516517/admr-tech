"use client";

import { useCallback, useMemo, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Route } from "next";

type ParamValue = string | number | boolean | null | undefined;
type ParamInput = ParamValue | ParamValue[];

export type ParamChanges = Record<string, ParamInput>;

interface WriteOptions {
  /** replace the history entry instead of pushing a new one (default: false) */
  replace?: boolean;
  /** scroll to top after navigation (default: false) */
  scroll?: boolean;
  /** keys to delete in the same update, e.g. ['page'] when a filter changes */
  reset?: string[];
}

export function useQueryParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const current = searchParams.toString();

  const buildParams = useCallback(
    (changes: ParamChanges, reset: string[] = []) => {
      const params = new URLSearchParams(current);

      for (const key of reset) params.delete(key);

      for (const [key, value] of Object.entries(changes)) {
        params.delete(key);

        if (Array.isArray(value)) {
          // multi-value: ?tag=a&tag=b
          for (const v of value) {
            if (v !== null && v !== undefined && v !== "") {
              params.append(key, String(v));
            }
          }
        } else if (value !== null && value !== undefined && value !== "") {
          params.set(key, String(value));
        }
      }

      return params.toString();
    },
    [current]
  );

  const buildHref = useCallback(
    (changes: ParamChanges, reset: string[] = []) => {
      const qs = buildParams(changes, reset);
      return (qs ? `${pathname}?${qs}` : pathname) as Route;
    },
    [buildParams, pathname]
  );

  const setMany = useCallback(
    (changes: ParamChanges, options: WriteOptions = {}) => {
      const { replace = false, scroll = false, reset = [] } = options;
      const qs = buildParams(changes, reset);
      const url = (qs ? `${pathname}?${qs}` : pathname) as Route;

      startTransition(() => {
        if (replace) router.replace(url, { scroll });
        else router.push(url, { scroll });
      });
    },
    [buildParams, pathname, router]
  );

  const set = useCallback(
    (key: string, value: ParamInput, options?: WriteOptions) =>
      setMany({ [key]: value }, options),
    [setMany]
  );

  const remove = useCallback(
    (keys: string | string[], options?: WriteOptions) => {
      const list = Array.isArray(keys) ? keys : [keys];
      setMany(Object.fromEntries(list.map((k) => [k, null])), options);
    },
    [setMany]
  );

  const clear = useCallback(
    (options: WriteOptions = {}) => {
      const { replace = false, scroll = false } = options;
      startTransition(() => {
        if (replace) router.replace(pathname as Route, { scroll });
        else router.push(pathname as Route, { scroll });
      });
    },
    [pathname, router]
  );

  const get = useCallback(
    (key: string) => searchParams.get(key),
    [searchParams]
  );

  const getAll = useCallback(
    (key: string) => searchParams.getAll(key),
    [searchParams]
  );

  return useMemo(
    () => ({ get, getAll, set, setMany, remove, clear, buildHref, isPending }),
    [get, getAll, set, setMany, remove, clear, buildHref, isPending]
  );
}
