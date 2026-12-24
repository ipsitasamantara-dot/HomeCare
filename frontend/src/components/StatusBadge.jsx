export default function StatusBadge({ status }) {
  // "Due Soon" becomes the CSS class "due-soon"
  const className = status.toLowerCase().replaceAll(" ", "-");
  return <span className={"badge " + className}>{status}</span>;
}
