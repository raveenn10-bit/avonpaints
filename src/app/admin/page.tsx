"use client";

import { AuthGate } from "@/components/erp/ui";
import { AdminApp } from "@/components/erp/AdminApp";

export default function AdminPage() {
  return <AuthGate title="Paintzone Admin">{(me, logout) => <AdminApp me={me} logout={logout} />}</AuthGate>;
}
