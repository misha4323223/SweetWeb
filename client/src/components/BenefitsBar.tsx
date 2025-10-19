import { Truck, ShieldCheck, CreditCard, RotateCcw } from "lucide-react";

const benefits = [
  {
    icon: Truck,
    title: 'Доставка по России',
    description: 'Курьерская доставка в любой город',
  },
  {
    icon: ShieldCheck,
    title: 'Бесплатная примерка',
    description: 'Несколько размеров на выбор',
  },
  {
    icon: CreditCard,
    title: 'Удобная оплата',
    description: 'Онлайн или при получении',
  },
  {
    icon: RotateCcw,
    title: 'Возврат 14 дней',
    description: 'Гарантия качества товара',
  },
];

export default function BenefitsBar() {
  return (
    <div className="bg-sidebar py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <benefit.icon className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-sm mb-1" data-testid={`text-benefit-title-${index}`}>
                  {benefit.title}
                </h3>
                <p className="text-xs text-muted-foreground" data-testid={`text-benefit-desc-${index}`}>
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
