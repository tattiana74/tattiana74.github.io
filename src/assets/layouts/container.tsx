import Sidebar from "./sidebar";
import { useState } from "react";

export default function Container(props) {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <main className="content-area">
          {props.children}
        </main>
      </div>
    </div>
  );
}
