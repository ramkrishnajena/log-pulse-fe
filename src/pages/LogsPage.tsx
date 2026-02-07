import { useState } from "react";
import { searchLogs } from "../api/logsApi";
import type { Log } from "../common/interface/log.interface";
import { Filters, LogList, SearchBar } from "../components";

export default function LogsPage() {
  const [q, setQ] = useState("");
  const [level, setLevel] = useState("");
  const [logs, setLogs] = useState<Log[]>([]);
  const [loading, setLoading] = useState(false);

  async function handleSearch() {
    setLoading(true);
    const data = await searchLogs({ q, level });
    setLogs(data.logs);
    setLoading(false);
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>LogPulse</h2>

      <SearchBar value={q} onChange={setQ} onSearch={handleSearch} />
      <Filters level={level} onLevelChange={setLevel} />

      {loading ? <p>Loading...</p> : <LogList logs={logs} />}
    </div>
  );
}
