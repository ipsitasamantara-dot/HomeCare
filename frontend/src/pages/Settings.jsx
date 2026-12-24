export default function Settings() {
  return (
    <>
      <h1>Settings</h1>
      <div className="card">
        <p><b>User:</b> {localStorage.getItem("name")}</p>
        <p><b>Application:</b> HomeCare, version 1.0.0</p>
        <p><b>Date format:</b> DD/MM/YYYY</p>
        <p><b>About:</b> A household appliance maintenance tracker.</p>
      </div>
    </>
  );
}
