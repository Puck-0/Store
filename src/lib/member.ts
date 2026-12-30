import "server-only";
import { serviceClient } from "./supabase/service";

export type MemberPerks = {
  member: { orders: number; level: number; name: string; percent: number };
  tiers: { level: number; name: string; min_orders: number; percent: number }[];
  /** The Champion's friend code and how many friends bought with it; null below the top level. */
  friend: { code: string; percent: number; uses: number; every: number; reward_percent: number } | null;
  rewards: { code: string; percent: number; milestone: number; used: boolean; expires_at: string | null }[];
};

/**
 * The perks of a signed-in customer, worked out by the database (phase 13). For a Champion this also makes the friend code
 * and any reward codes they have earned, once. Returns null when phase13.sql has not been run yet or the call fails, so the
 * page simply shows the plain level badge.
 */
export async function getMemberPerks(userId: string): Promise<MemberPerks | null> {
  const db = serviceClient();
  if (!db) return null;
  const { data, error } = await db.rpc("claim_member_rewards", { p_user: userId });
  if (error || !data) return null;
  return data as MemberPerks;
}
