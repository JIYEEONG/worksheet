import React from "react";
import { domainLabel } from "./path.js";

export function DomainTag({ code }) {
  const label = domainLabel(code);
  return label ? <span className="domain-tag">{label}</span> : null;
}
