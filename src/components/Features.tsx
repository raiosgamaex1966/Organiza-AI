import { FeatureCard } from "./FeatureCard";
import {
  BarChart3,
  MessageCircle,
  BellRing,
  CalendarClock,
  Smartphone,
  CreditCard,
  Target,
  Car,
  Sparkles,
} from "lucide-react";

export const Features = () => {
  const features = [
    {
      icon: MessageCircle,
      title: "WhatsApp com IA (Texto, Áudio e Recibos)",
      description:
        "Envie texto, áudio ou foto da nota fiscal/PIX no WhatsApp. Errou? É só pedir 'Apagar último gasto' que a IA desfaz na hora.",
      color: "green",
    },
    {
      icon: CreditCard,
      title: "Parcelamento e Orçamento Inteligente",
      description:
        "Falou 'TV em 10x de 200'? Ele agenda as parcelas mês a mês. Defina limites por categoria e receba alertas ao atingir 80%.",
      color: "blue",
    },
    {
      icon: BellRing,
      title: "Lembretes e Dívidas no WhatsApp",
      description:
        "Crie, consulte ou cancele lembretes por texto, áudio ou foto, e receba avisos automáticos às 08h do que vence no dia.",
      color: "yellow",
    },
    {
      icon: CalendarClock,
      title: "Resumo Mensal Todo Dia 1º",
      description:
        "No primeiro dia de cada mês, receba no WhatsApp seu fechamento completo: entradas, saídas, saldo e as 3 categorias onde mais gastou.",
      color: "indigo",
    },
    {
      icon: Smartphone,
      title: "App Instalável (PWA) com Câmera",
      description:
        "Instale no Android, iPhone ou PC com 1 clique, tema Claro/Escuro automático e botão de câmera para fotografar recibos direto no app.",
      color: "orange",
    },
    {
      icon: BarChart3,
      title: "Em Caixa, Pagas e A Pagar",
      description:
        "Veja em tempo real suas Receitas, Despesas Pagas e Contas A Pagar. O saldo Em Caixa mostra exatamente o que você tem em mãos hoje.",
      color: "blue",
    },
    {
      icon: Target,
      title: "Metas, Dívidas com IA e Relatórios",
      description:
        "Monte planos de quitação de dívidas com Consultor IA, acompanhe metas financeiras e exporte relatórios completos em PDF e Excel (CSV).",
      color: "purple",
    },
    {
      icon: Car,
      title: "Gestão de Veículos e Mercado",
      description:
        "Controle quilometragem, manutenções do carro e organize sua lista de compras e orçamento de supermercado no mesmo lugar.",
      color: "green",
    },
    {
      icon: Sparkles,
      title: "Conta Demonstração em 1 Clique",
      description:
        "Quer experimentar antes de cadastrar? Acesse nossa Conta Demonstração na tela de login com dados prontos e teste tudo na hora.",
      color: "purple",
    },
  ];

  return (
    <section id="recursos" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">RECURSOS</h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Tudo o que você precisa para controlar suas finanças no piloto automático
          </p>
          <p className="text-slate-500 dark:text-slate-400 mt-4">
            Conheça os diferenciais que tornam o Organiza-AI o assistente financeiro mais completo no WhatsApp e na Web.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              color={feature.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
