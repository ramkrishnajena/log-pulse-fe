import type { Log } from "../../common/interface/log.interface";

export default function LogList({ logs }: { logs: Log[] }) {
  return (
    <ul>
      {logs.map((log, idx) => (
        <li key={idx} style={{ marginBottom: 10 }}>
          <strong>[{log.level}]</strong> {log.message}
          <br />
          <small>
            {log.resourceId} | {new Date(log.timestamp).toLocaleString()}
          </small>
        </li>
      ))}
    </ul>
  );
}
