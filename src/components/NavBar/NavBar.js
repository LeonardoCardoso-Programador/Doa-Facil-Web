"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./NavBar.module.css";

function NavBar() {
  const [menuAberto, setMenuAberto] = useState(false);

  const alternarMenu = () => {
    setMenuAberto(!menuAberto);
  };

  return (
    <nav className={styles.navbar}>
      <h2 className={styles.logo}>DoaFacíl</h2>
      <div
        className={`${styles["menu-icon"]} ${menuAberto ? styles.ativo : ""}`}
        onClick={alternarMenu}
      >
        &#9776;
      </div>

      <ul
        className={`${styles["nav-links"]} ${menuAberto ? styles.ativo : ""}`}
      >
        <li>
          <Link href="/">Início</Link>
        </li>
        <li>
          <Link href="/sobre">Minhas Doações</Link>
        </li>
        <li>
          <Link href="/contato">Meu Perfil</Link>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;
