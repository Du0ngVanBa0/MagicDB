import initWasm, { DropEngine } from '../wasm/magicdb_core';
import type {
  DifficultyMode,
  ItemKind,
  ItemQueryResult,
  Locale,
  ModeSummary,
  QueryResponse,
  SortMode,
  StageHitOutput,
} from '../types/drops';

export interface WasmDropService {
  getSummary(includeBonus: boolean): ModeSummary;
  queryItems(
    query: string,
    kind: ItemKind,
    star: number,
    diff: DifficultyMode,
    includeBonus: boolean,
    sortMode: SortMode,
  ): QueryResponse;
  getItemStages(itemKey: string, diff: DifficultyMode, includeBonus: boolean): StageHitOutput[];
  formatCopyText(itemKey: string, diff: DifficultyMode, includeBonus: boolean, lang: Locale): string;
  bootMs: number;
}

let cachedService: Promise<WasmDropService> | null = null;

export function loadDropEngine(): Promise<WasmDropService> {
  if (cachedService) return cachedService;

  cachedService = (async () => {
    const t0 = performance.now();
    const [, jsonRes] = await Promise.all([
      initWasm(),
      fetch('./data/drops.json'),
    ]);
    if (!jsonRes.ok) {
      throw new Error(`Failed to fetch drops.json (${jsonRes.status})`);
    }
    const rawJson = await jsonRes.text();
    const engine = new DropEngine(rawJson);
    const bootMs = Math.round((performance.now() - t0) * 10) / 10;

    return {
      bootMs,
      getSummary(includeBonus: boolean): ModeSummary {
        return JSON.parse(engine.get_summary(includeBonus)) as ModeSummary;
      },
      queryItems(
        query: string,
        kind: ItemKind,
        star: number,
        diff: DifficultyMode,
        includeBonus: boolean,
        sortMode: SortMode,
      ): QueryResponse {
        const q0 = performance.now();
        const items = JSON.parse(
          engine.query_items(query, kind, star, diff, includeBonus, sortMode),
        ) as ItemQueryResult[];
        const elapsedMs = Math.round((performance.now() - q0) * 100) / 100;
        return { items, elapsedMs };
      },
      getItemStages(itemKey: string, diff: DifficultyMode, includeBonus: boolean): StageHitOutput[] {
        return JSON.parse(engine.get_item_stages(itemKey, diff, includeBonus)) as StageHitOutput[];
      },
      formatCopyText(itemKey: string, diff: DifficultyMode, includeBonus: boolean, lang: Locale): string {
        return engine.format_copy_text(itemKey, diff, includeBonus, lang);
      },
    };
  })();

  return cachedService;
}
