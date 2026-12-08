"use client";

import { AuthGate } from "@/components/erp/ui";
import { Pos } from "@/components/erp/Pos";

export default function PosPage() {
  return <AuthGate title="Paintzone POS">{(me, logout) => <Pos me={me} logout={logout} />}</AuthGate>;
}
