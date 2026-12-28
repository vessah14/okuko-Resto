import PageHero from "@/components/PageHero";
import Cart from "@/components/Cart";

export const metadata = {
  title: "Commander | Okuko Bonamoussadi",
  description: "Votre panier Okuko : vérifiez votre commande, ajustez les quantités et envoyez-la sur WhatsApp pour confirmation.",
  openGraph: {
    title: "Commander | Okuko Bonamoussadi",
    description: "Panier, récapitulatif et commande WhatsApp chez Okuko Bonamoussadi.",
    type: "website",
    locale: "fr_CM"
  }
};

export default function OrderPage() {
  return (
    <>
    <PageHero
      title={<>Votre panier,<br />prêt à envoyer.</>}
      lead="Vérifiez vos plats et envoyez la commande sur WhatsApp. Okuko vous répond avec le total final et le délai."
      current="Commander"
    />

    <section className="section section--paper">
      <div className="wrap">
        <Cart />
      </div>
    </section>
    </>
  );
}
