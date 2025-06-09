"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./Slogan.module.css";

export default function Slogan() {
  return (
    <section className={styles.banner}>
      <div className={styles.bannerImage}>
        <Image
          src="/imagens/fundo.jpg"
          alt="Mãos entregando caixa de doação"
          fill
          style={{ objectFit: "cover" }}
          priority
        />
      </div>
      <div className={styles.bannerText}>
        <h1 className={styles.title}>Transforme vidas com sua doação</h1>
        <p className={styles.subtitle}>
          Ajude aqueles que precisam, fazendo uma doação hoje.
        </p>
        <Link href="/fazer-doacao" className={styles.ctaButton}>
          Fazer uma doação
        </Link>
      </div>
    </section>
  );
}
