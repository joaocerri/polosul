import type { Metadata } from "next";
import CheckoutForm from "@/components/CheckoutForm";

export const metadata: Metadata = {
  title: "Finalizar pedido",
  description:
    "Finalize seu pedido na Polo Sul: escolha retirada ou entrega, forma de pagamento e envie direto pelo WhatsApp.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return <CheckoutForm />;
}
