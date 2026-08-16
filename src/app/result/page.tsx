'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Lock,
  Check,
  CloudLightning,
  Sun,
  ArrowRight,
  Timer,
  Flame,
} from 'lucide-react';
import {
  PLANS,
  STORAGE_KEY,
  CRISIS_TEXT,
  computeCrisis,
  ELEMENT_OF,
  SITE,
  type CrisisResult,
} from '@/lib/content';
import type { PlanId, UserData } from '@/lib/types';

// Сколько лет открывает каждый тариф — для мини-таймлайна в карточке.
const COVERAGE = [3, 10, 20];

export default function ResultPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [result, setResult] = useState<CrisisResult | null>(null);
  const [paying, setPaying] = useState<PlanId | null>(null);
  const [payError, setPayError] = useState('');

  useEffect(() => {
    let data: UserData = {};
    try {
      data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') as UserData;
    } catch {
      data = {};
    }
    const computed = computeCrisis(data);
    if (!computed) {
      router.replace('/');
      return;
    }
    setUser(data);
    setResult(computed);
  }, [router]);

  const pay = async (plan: PlanId) => {
    if (!user) return;
    setPaying(plan);
    setPayError('');
    localStorage.setItem('selected_plan', plan);
    try {
      const res = await fetch('/api/create-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan, userData: user }),
      });
      const data = await res.json();
      if (data?.confirmationUrl) {
        window.location.href = data.confirmationUrl;
        return;
      }
      setPayError(data?.error || 'Не удалось создать платёж. Попробуйте ещё раз.');
    } catch {
      setPayError('Сервис оплаты временно недоступен. Попробуйте через минуту.');
    }
    setPaying(null);
  };

  if (!user || !result) {
    return (
      <main className="shell" style={{ padding: '120px 20px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Считаем таймлайн...</p>
      </main>
    );
  }

  // Первые три года показываем бесплатно, остальное — под замком.
  const freeYears = result.crisisYears.filter((y) => y <= 3);
  const lockedYears = result.crisisYears.filter((y) => y > 3);

  return (
    <>
      <main className="shell" style={{ paddingTop: 48 }}>
        <motion.section
          className="pair-head"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1>
            {result.sign1} и {result.sign2}
          </h1>
          <p className="together">
            {ELEMENT_OF[result.sign1]} и {ELEMENT_OF[result.sign2]} · вместе{' '}
            {result.yearsTogether} {result.yearsTogether === 1 ? 'год' : 'лет'}
          </p>
        </motion.section>

        <div className="rule">
          <Timer size={17} strokeWidth={1.8} />
        </div>

        <section className="narrow">
          <div className="info-card">
            <h3>
              <Sun size={17} strokeWidth={1.9} />
              Текущий год отношений
            </h3>
            <p>{result.currentStatus}</p>
          </div>

          <h2 className="section-title" style={{ marginTop: 34, fontSize: 22 }}>
            Таймлайн вашей пары
          </h2>

          <div className="timeline">
            {freeYears.map((year) => (
              <motion.div
                className="tl-item"
                data-kind={year === result.yearsTogether ? 'now' : 'storm'}
                key={year}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: year * 0.05 }}
              >
                <div className="tl-dot">
                  <CloudLightning size={16} strokeWidth={2} />
                </div>
                <div className="tl-body">
                  <p className="tl-year">{year}-й год · шторм</p>
                  <p className="tl-text">{CRISIS_TEXT[year]}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="lock-stack">
            <div className="lock-veil">
              <Lock size={26} strokeWidth={1.7} color="var(--accent)" />
              <h3>Таймлайн обрывается на 3 годах</h3>
              <p>
                Кризисы {lockedYears.join(', ')} лет, руководство выживания, динамика стихий
                и прогноз на 2026 год — открываются вехами ниже.
              </p>
            </div>

            <div className="locked-blur" aria-hidden="true">
              <div className="timeline">
                {lockedYears.map((year) => (
                  <div className="tl-item" data-kind="storm" key={year}>
                    <div className="tl-dot">
                      <CloudLightning size={16} strokeWidth={2} />
                    </div>
                    <div className="tl-body">
                      <p className="tl-year">{year}-й год · шторм</p>
                      <p className="tl-text">{CRISIS_TEXT[year]}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="info-card">
                <h3>
                  <Flame size={17} strokeWidth={1.9} />
                  Динамика стихий
                </h3>
                <p>{result.elementText}</p>
              </div>
            </div>
          </div>
        </section>

        <div className="rule">
          <CloudLightning size={17} strokeWidth={1.8} />
        </div>

        <section>
          <h2 className="section-title">Откройте таймлайн дальше</h2>
          <p className="section-lead">
            Каждая веха открывает следующий отрезок отношений — с разбором каждого кризиса
            и планом, как его пройти.
          </p>

          <div className="milestones">
            {PLANS.map((plan, index) => {
              const discount = Math.round((1 - plan.price / plan.oldPrice) * 100);
              const filled = COVERAGE[index];
              return (
                <div
                  key={plan.id}
                  className="milestone"
                  data-featured={plan.featured ? 'true' : 'false'}
                >
                  {plan.featured ? (
                    <span className="milestone-badge">Выбор большинства</span>
                  ) : null}

                  <div className="milestone-track" aria-hidden="true">
                    {Array.from({ length: 20 }, (_, i) => (
                      <i key={i} data-on={i < filled ? 'true' : 'false'} />
                    ))}
                  </div>

                  <h3>{plan.name}</h3>
                  <p className="milestone-tagline">{plan.tagline}</p>

                  <div className="milestone-price">
                    <span className="now">{plan.price} ₽</span>
                    <span className="was">{plan.oldPrice} ₽</span>
                    <span className="off">−{discount}%</span>
                  </div>

                  <ul className="milestone-features">
                    {plan.features.map((f) => (
                      <li key={f}>
                        <Check size={15} strokeWidth={2.4} />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <button
                    className="milestone-cta"
                    disabled={paying !== null}
                    onClick={() => pay(plan.id)}
                  >
                    {paying === plan.id ? (
                      'Открываем оплату...'
                    ) : (
                      <>
                        Открыть отрезок
                        <ArrowRight size={16} strokeWidth={2} />
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {payError ? (
            <p className="field-error" style={{ textAlign: 'center', marginTop: 20 }}>
              {payError}
            </p>
          ) : null}

          <p
            style={{
              textAlign: 'center',
              marginTop: 26,
              fontSize: 13.5,
              color: 'var(--text-secondary)',
            }}
          >
            Оплата через ЮKassa. Доступны карты, СБП, кошельки и рассрочка.
            <br />
            Результат открывается сразу после оплаты и дублируется на почту.
          </p>
        </section>
      </main>

      <footer className="site-foot shell">
        <p>
          <Link href="/privacy">Политика конфиденциальности</Link>
          <Link href="/offer">Публичная оферта</Link>
        </p>
        <p>
          Евдокимов Даниил Владимирович · ИНН 381928138362 · Самозанятый
          <br />
          danyavdkmvv3@gmail.com · @dvdkmv
        </p>
        <p className="disclaimer">
          {SITE.name} — развлекательный сервис. Материалы не являются психологической
          консультацией.
        </p>
      </footer>
    </>
  );
}
