use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use wasm_bindgen::prelude::*;

#[derive(Deserialize)]
struct RawDataset {
    items: Vec<RawItem>,
    stages: Vec<RawStage>,
}

#[derive(Deserialize, Clone)]
struct RawItem {
    key: String,
    kind: u8,
    tid: u32,
    name: String,
    star: u8,
    icon: String,
}

#[derive(Deserialize, Clone)]
struct RawStageDrop {
    key: String,
    amt: u32,
    bonus: bool,
}

#[derive(Deserialize, Clone)]
struct RawStage {
    qid: u32,
    diff: u8,
    map: u16,
    ord: u16,
    ch: u16,
    #[serde(rename = "chName")]
    ch_name: String,
    stg: u16,
    #[serde(rename = "stgName")]
    stg_name: String,
    lv: u16,
    mlv: String,
    fc: u16,
    ap: u16,
    exp: u32,
    gold: u32,
    drops: Vec<RawStageDrop>,
}

struct HitRef {
    stage_idx: usize,
    amt: u32,
    bonus: bool,
}

struct IndexedItem {
    raw: RawItem,
    search_key: String,
    name_lower: String,
    hits: Vec<HitRef>,
}

#[derive(Serialize)]
struct ModeSummary {
    #[serde(rename = "totalStages")]
    total_stages: usize,
    #[serde(rename = "normalStages")]
    normal_stages: usize,
    #[serde(rename = "hardStages")]
    hard_stages: usize,
    #[serde(rename = "sssStages")]
    sss_stages: usize,
    #[serde(rename = "totalItems")]
    total_items: usize,
    #[serde(rename = "fragmentItems")]
    fragment_items: usize,
    #[serde(rename = "heroItems")]
    hero_items: usize,
    #[serde(rename = "equipItems")]
    equip_items: usize,
    #[serde(rename = "propItems")]
    prop_items: usize,
}

#[derive(Serialize)]
struct ItemQueryResult {
    key: String,
    kind: u8,
    tid: u32,
    name: String,
    star: u8,
    icon: String,
    #[serde(rename = "matchedCount")]
    matched_count: usize,
    #[serde(rename = "normalCount")]
    normal_count: usize,
    #[serde(rename = "hardCount")]
    hard_count: usize,
    #[serde(rename = "sssCount")]
    sss_count: usize,
}

#[derive(Serialize)]
struct ResolvedStageDrop {
    key: String,
    kind: u8,
    name: String,
    star: u8,
    icon: String,
    amt: u32,
    bonus: bool,
}

#[derive(Serialize)]
struct StageHitOutput {
    qid: u32,
    diff: u8,
    map: u16,
    ord: u16,
    ch: u16,
    #[serde(rename = "chName")]
    ch_name: String,
    stg: u16,
    #[serde(rename = "stgName")]
    stg_name: String,
    lv: u16,
    mlv: String,
    fc: u16,
    ap: u16,
    exp: u32,
    gold: u32,
    amt: u32,
    bonus: bool,
    #[serde(rename = "allDrops")]
    all_drops: Vec<ResolvedStageDrop>,
}

#[wasm_bindgen]
pub struct DropEngine {
    items: Vec<IndexedItem>,
    item_idx_by_key: HashMap<String, usize>,
    stages: Vec<RawStage>,
    normal_stages: usize,
    hard_stages: usize,
    sss_stages: usize,
}

fn kind_order(kind: u8) -> u8 {
    match kind {
        7 => 1, // Hero Fragment
        4 => 2, // Hero Card
        5 => 3, // Equipment
        6 => 4, // Prop
        1 => 5, // Diamond
        2 => 6, // Gold
        _ => 9,
    }
}

fn kind_label(kind: u8, is_vi: bool) -> &'static str {
    if is_vi {
        match kind {
            7 => "Mảnh tướng",
            4 => "Tướng nguyên con",
            5 => "Trang bị",
            6 => "Đạo cụ",
            1 => "Kim Cương",
            2 => "Vàng",
            _ => "Khác",
        }
    } else {
        match kind {
            7 => "Hero Fragment",
            4 => "Hero Card",
            5 => "Equipment",
            6 => "Prop",
            1 => "Diamond",
            2 => "Gold",
            _ => "Other",
        }
    }
}

fn diff_label(diff: u8) -> &'static str {
    match diff {
        1 => "Normal",
        2 => "Hard / Elite",
        _ => "Nightmare (SSS)",
    }
}

#[wasm_bindgen]
impl DropEngine {
    #[wasm_bindgen(constructor)]
    pub fn new(json_str: &str) -> Result<DropEngine, JsValue> {
        let raw: RawDataset = serde_json::from_str(json_str)
            .map_err(|e| JsValue::from_str(&format!("Invalid drops JSON: {}", e)))?;

        let mut items: Vec<IndexedItem> = Vec::with_capacity(raw.items.len());
        let mut item_idx_by_key: HashMap<String, usize> = HashMap::with_capacity(raw.items.len());

        for item in raw.items {
            let name_lower = item.name.to_lowercase();
            let search_key = format!("{} {} {}s {}*", name_lower, item.tid, item.star, item.star);
            let idx = items.len();
            item_idx_by_key.insert(item.key.clone(), idx);
            items.push(IndexedItem {
                raw: item,
                search_key,
                name_lower,
                hits: Vec::new(),
            });
        }

        let mut normal_stages = 0usize;
        let mut hard_stages = 0usize;
        let mut sss_stages = 0usize;

        for (s_idx, st) in raw.stages.iter().enumerate() {
            match st.diff {
                1 => normal_stages += 1,
                2 => hard_stages += 1,
                _ => sss_stages += 1,
            }
            for drop in &st.drops {
                if let Some(&i_idx) = item_idx_by_key.get(&drop.key) {
                    items[i_idx].hits.push(HitRef {
                        stage_idx: s_idx,
                        amt: drop.amt,
                        bonus: drop.bonus,
                    });
                }
            }
        }

        for item in &mut items {
            item.hits.sort_by(|a, b| {
                let sa = &raw.stages[a.stage_idx];
                let sb = &raw.stages[b.stage_idx];
                a.bonus
                    .cmp(&b.bonus)
                    .then_with(|| sa.diff.cmp(&sb.diff))
                    .then_with(|| sa.ch.cmp(&sb.ch))
                    .then_with(|| sa.stg.cmp(&sb.stg))
            });
        }

        Ok(DropEngine {
            items,
            item_idx_by_key,
            stages: raw.stages,
            normal_stages,
            hard_stages,
            sss_stages,
        })
    }

    pub fn get_summary(&self, include_bonus: bool) -> String {
        let mut fragment_items = 0usize;
        let mut hero_items = 0usize;
        let mut equip_items = 0usize;
        let mut prop_items = 0usize;
        let mut total_items = 0usize;

        for item in &self.items {
            let has_hit = item.hits.iter().any(|h| include_bonus || !h.bonus);
            if !has_hit {
                continue;
            }
            total_items += 1;
            match item.raw.kind {
                7 => fragment_items += 1,
                4 => hero_items += 1,
                5 => equip_items += 1,
                6 => prop_items += 1,
                _ => {}
            }
        }

        let summary = ModeSummary {
            total_stages: self.stages.len(),
            normal_stages: self.normal_stages,
            hard_stages: self.hard_stages,
            sss_stages: self.sss_stages,
            total_items,
            fragment_items,
            hero_items,
            equip_items,
            prop_items,
        };
        serde_json::to_string(&summary).unwrap_or_else(|_| "{}".to_string())
    }

    pub fn query_items(
        &self,
        query: &str,
        kind: i32,
        star: i32,
        diff: i32,
        include_bonus: bool,
        sort_mode: &str,
    ) -> String {
        let q = query.trim().to_lowercase();
        let tokens: Vec<&str> = q.split_whitespace().collect();

        let mut scored: Vec<(u8, ItemQueryResult)> = Vec::new();

        for item in &self.items {
            if kind > 0 && item.raw.kind as i32 != kind {
                continue;
            }
            if star > 0 && item.raw.star as i32 != star {
                continue;
            }
            if !tokens.is_empty() && !tokens.iter().all(|tok| item.search_key.contains(tok)) {
                continue;
            }

            let mut normal_count = 0usize;
            let mut hard_count = 0usize;
            let mut sss_count = 0usize;
            let mut matched_count = 0usize;

            for h in &item.hits {
                if !include_bonus && h.bonus {
                    continue;
                }
                let st_diff = self.stages[h.stage_idx].diff;
                match st_diff {
                    1 => normal_count += 1,
                    2 => hard_count += 1,
                    _ => sss_count += 1,
                }
                if diff == 0 || st_diff as i32 == diff {
                    matched_count += 1;
                }
            }

            if matched_count == 0 {
                continue;
            }

            let relevance = if q.is_empty() {
                0
            } else if item.name_lower == q {
                0
            } else if item.name_lower.starts_with(&q) {
                1
            } else {
                2
            };

            scored.push((
                relevance,
                ItemQueryResult {
                    key: item.raw.key.clone(),
                    kind: item.raw.kind,
                    tid: item.raw.tid,
                    name: item.raw.name.clone(),
                    star: item.raw.star,
                    icon: item.raw.icon.clone(),
                    matched_count,
                    normal_count,
                    hard_count,
                    sss_count,
                },
            ));
        }

        scored.sort_by(|(ra, a), (rb, b)| {
            let rel_cmp = ra.cmp(rb);
            if !q.is_empty() && rel_cmp != std::cmp::Ordering::Equal {
                return rel_cmp;
            }
            match sort_mode {
                "stages_desc" => b
                    .matched_count
                    .cmp(&a.matched_count)
                    .then_with(|| b.star.cmp(&a.star))
                    .then_with(|| a.name.cmp(&b.name)),
                "name_asc" => a
                    .name
                    .to_lowercase()
                    .cmp(&b.name.to_lowercase())
                    .then_with(|| b.star.cmp(&a.star)),
                _ => kind_order(a.kind)
                    .cmp(&kind_order(b.kind))
                    .then_with(|| b.star.cmp(&a.star))
                    .then_with(|| a.name.cmp(&b.name)),
            }
        });

        let results: Vec<ItemQueryResult> = scored.into_iter().map(|(_, r)| r).collect();
        serde_json::to_string(&results).unwrap_or_else(|_| "[]".to_string())
    }

    pub fn get_item_stages(&self, item_key: &str, diff: i32, include_bonus: bool) -> String {
        let Some(&idx) = self.item_idx_by_key.get(item_key) else {
            return "[]".to_string();
        };

        let mut out: Vec<StageHitOutput> = Vec::new();
        for h in &self.items[idx].hits {
            if !include_bonus && h.bonus {
                continue;
            }
            let st = &self.stages[h.stage_idx];
            if diff > 0 && st.diff as i32 != diff {
                continue;
            }

            let all_drops: Vec<ResolvedStageDrop> = st
                .drops
                .iter()
                .filter_map(|d| {
                    self.item_idx_by_key.get(&d.key).map(|&di| {
                        let it = &self.items[di].raw;
                        ResolvedStageDrop {
                            key: it.key.clone(),
                            kind: it.kind,
                            name: it.name.clone(),
                            star: it.star,
                            icon: it.icon.clone(),
                            amt: d.amt,
                            bonus: d.bonus,
                        }
                    })
                })
                .collect();

            out.push(StageHitOutput {
                qid: st.qid,
                diff: st.diff,
                map: st.map,
                ord: st.ord,
                ch: st.ch,
                ch_name: st.ch_name.clone(),
                stg: st.stg,
                stg_name: st.stg_name.clone(),
                lv: st.lv,
                mlv: st.mlv.clone(),
                fc: st.fc,
                ap: st.ap,
                exp: st.exp,
                gold: st.gold,
                amt: h.amt,
                bonus: h.bonus,
                all_drops,
            });
        }

        serde_json::to_string(&out).unwrap_or_else(|_| "[]".to_string())
    }

    pub fn format_copy_text(
        &self,
        item_key: &str,
        diff: i32,
        include_bonus: bool,
        lang: &str,
    ) -> String {
        let Some(&idx) = self.item_idx_by_key.get(item_key) else {
            return String::new();
        };
        let item = &self.items[idx];
        let is_vi = lang == "vi";
        let mut lines: Vec<String> = Vec::new();
        let mut count = 0usize;

        for h in &item.hits {
            if !include_bonus && h.bonus {
                continue;
            }
            let st = &self.stages[h.stage_idx];
            if diff > 0 && st.diff as i32 != diff {
                continue;
            }
            count += 1;
            let bonus_tag = if h.bonus {
                if is_vi { " (Thưởng 1 lần)" } else { " (1st Clear)" }
            } else {
                ""
            };
            if is_vi {
                lines.push(format!(
                    "- [{}] Map {}-{} | Ch.{} ({}) | Ải {} ({}) | x{}{} | Lv.{}, {} lượt, {} TL",
                    diff_label(st.diff),
                    st.map,
                    st.ord,
                    st.ch,
                    st.ch_name,
                    st.stg,
                    st.stg_name,
                    h.amt,
                    bonus_tag,
                    st.lv,
                    st.fc,
                    st.ap
                ));
            } else {
                lines.push(format!(
                    "- [{}] Map {}-{} | Ch.{} ({}) | Stage {} ({}) | x{}{} | Lv.{}, {} runs, {} AP",
                    diff_label(st.diff),
                    st.map,
                    st.ord,
                    st.ch,
                    st.ch_name,
                    st.stg,
                    st.stg_name,
                    h.amt,
                    bonus_tag,
                    st.lv,
                    st.fc,
                    st.ap
                ));
            }
        }

        let header = if is_vi {
            format!(
                "=== {}: {} ({}★) — {} ải ===",
                kind_label(item.raw.kind, true),
                item.raw.name,
                item.raw.star,
                count
            )
        } else {
            format!(
                "=== {}: {} ({}★) — {} stages ===",
                kind_label(item.raw.kind, false),
                item.raw.name,
                item.raw.star,
                count
            )
        };

        if lines.is_empty() {
            header
        } else {
            format!("{}\n{}", header, lines.join("\n"))
        }
    }
}
