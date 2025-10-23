import React from "react";

export default function Footer() {
  return (
    <footer className="text-center py-3 border-top mt-5">
      <small>
        © {new Date().getFullYear()} Rayane Ramdane — Tous droits réservés.
      </small>
    </footer>
  );
}
