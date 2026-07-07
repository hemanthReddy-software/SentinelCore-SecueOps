import {
  FaTachometerAlt,
  FaServer,
  FaExclamationTriangle,
  FaBug,
  FaClipboardCheck,
  FaShieldAlt,
  FaCode
} from "react-icons/fa";

import "./Dashboard.css";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2>SecureOps</h2>

      <ul>

        <li className="active">
          <FaTachometerAlt /> Dashboard
        </li>

        <li>
          <FaServer /> Assets
        </li>

        <li>
          <FaExclamationTriangle /> Incidents
        </li>

        <li>
          <FaBug /> Vulnerabilities
        </li>

        <li>
          <FaClipboardCheck /> Audit
        </li>

        <li>
          <FaShieldAlt /> Compliance
        </li>

        <li>
          <FaCode /> DevSecOps
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;