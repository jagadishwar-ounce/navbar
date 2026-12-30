import { logout } from "@frontenddevs/auth-utility";
import { navigateToUrl } from "single-spa";
import "./root.css";

export default function Root(props) {
  return (
    <>
      <div>
        <div className="btnsContain">
          <div className="heading">
            <h2>👤 Company Portal</h2>
          </div>
          <div className="btns">
            <button onClick={() => navigateToUrl("/dashboard")}>Home</button>
            <button onClick={logout}>logout</button>
          </div>
        </div>
      </div>
    </>
  );
}
