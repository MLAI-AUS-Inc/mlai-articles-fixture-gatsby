import React from "react";
import { Link } from "gatsby";

export default function Home() {
  return (
    <main>
      <h1>MLAI framework sandbox</h1>
      <p>A website used to verify one-click article preparation.</p>
      <Link to="/blog/">Blog</Link>
    </main>
  );
}
