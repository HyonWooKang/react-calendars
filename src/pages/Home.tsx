import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ width: "auto" }}>
      <div style={{ padding: "3rem" }}>
        <ol>
          <Link to={"/reactcalendar"}>
            <li>React Calendar</li>
          </Link>
        </ol>
      </div>
    </div>
  );
}
