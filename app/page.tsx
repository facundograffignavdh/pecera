import Encabezado from "@/components/Encabezado";
import FeedMezclado from "@/components/FeedMezclado";
import type { Metadata } from "next";
import { getFeed } from "@/lib/datos";

// Sin esto, /?src=compartir y pecera.lat con o sin www cuentan como páginas distintas.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export const revalidate = 60;

export default async function Home() {
  return (
    <>
      <Encabezado variante="feed" />
      <FeedMezclado items={await getFeed()} />
    </>
  );
}
