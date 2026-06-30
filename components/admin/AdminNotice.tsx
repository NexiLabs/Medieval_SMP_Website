export default function AdminNotice({ message, type = "info" }: { message: string; type?: "info" | "success" | "error" }) {
  return <p className={`adminNotice ${type}`}>{message}</p>;
}
