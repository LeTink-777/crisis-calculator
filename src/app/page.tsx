'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { CloudLightning, ArrowRight, Sun } from 'lucide-react';
import { SIGNS, STORAGE_KEY, SITE } from '@/lib/content';

export default function HomePage() {
  const router = useRouter();
  const [startDate, setStartDate] = useState('');
  const [sign1, setSign1] = useState('');
  const [sign2, setSign2] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!startDate) {
      setError('Укажите дату начала отношений.');
      return;
    }
    if (new Date(startDate).getTime() > Date.now()) {
      setError('Дата начала отношений не может быть в будущем.');
      return;
    }
    if (!sign1 || !sign2) {
      setError('Выберите оба знака зодиака.');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setError('Укажите корректный e-mail — на него придёт результат.');
      return;
    }

    setError('');
    setBusy(true);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        startDate,
        sign1,
        sign2,
        email: email.trim(),
        name: name.trim() || 'Клиент',
      })
    );
    router.push('/result');
  };

  return (
    <>
      <main className="shell">
        <section className="hero">
          <span className="hero-mark">
            <CloudLightning size={14} strokeWidth={2} />
            Прогноз по годам
          </span>
          <h1>
            На каком году у вашей пары будет кризис — <em>и как его пережить</em>
          </h1>
          <p className="hero-sub">
            Кризисы в отношениях приходят не случайно: у них есть предсказуемые точки.
            Мы считаем их по дате начала отношений и стихиям обоих партнёров.
          </p>
          <p className="hero-note">Расчёт занимает 20 секунд. Базовый результат — бесплатно.</p>
        </section>

        <section className="narrow" id="form">
          <form className="form-card" onSubmit={submit}>
            <div className="field">
              <label htmlFor="start">Дата начала отношений</label>
              <input
                id="start"
                type="date"
                value={startDate}
                max={new Date().toISOString().slice(0, 10)}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>

            <div className="pair-fields">
              <div className="field">
                <label htmlFor="s1">Знак зодиака — первый</label>
                <select id="s1" value={sign1} onChange={(e) => setSign1(e.target.value)} required>
                  <option value="">Выберите</option>
                  {SIGNS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="s2">Знак зодиака — второй</label>
                <select id="s2" value={sign2} onChange={(e) => setSign2(e.target.value)} required>
                  <option value="">Выберите</option>
                  {SIGNS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="name">Ваше имя</label>
              <input
                id="name"
                type="text"
                placeholder="Как к вам обращаться"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={40}
              />
            </div>

            <div className="field">
              <label htmlFor="email">E-mail для результата</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {error ? <p className="field-error">{error}</p> : null}

            <button className="btn-primary" type="submit" disabled={busy}>
              <CloudLightning size={18} strokeWidth={2} />
              {busy ? 'Считаем таймлайн...' : 'Рассчитать кризисные точки'}
            </button>

            <p className="consent">
              Нажимая кнопку, вы соглашаетесь с{' '}
              <Link href="/privacy">политикой конфиденциальности</Link> и{' '}
              <Link href="/offer">условиями оферты</Link>.
            </p>
          </form>
        </section>

        <div className="rule">
          <Sun size={17} strokeWidth={1.8} />
        </div>

        <section className="narrow">
          <h2 className="section-title">Как считаются кризисы</h2>
          <p className="section-lead">
            Базовые точки напряжения — 1, 3, 7, 14 и 21 год. Стихии партнёров сдвигают эту
            картину, добавляя или убирая отдельные годы.
          </p>

          <div style={{ marginTop: 26 }}>
            <div className="faq-item">
              <h3>Почему именно эти годы?</h3>
              <p>
                Это классические точки, на которых у большинства пар меняется структура
                отношений: заканчивается притирка, заканчивается новизна, исчерпываются
                первоначальные цели.
              </p>
            </div>
            <div className="faq-item">
              <h3>Как влияют стихии?</h3>
              <p>
                Одинаковые стихии добавляют кризис пятого года. Противоположные — обычно
                снимают кризис четырнадцатого. Поддерживающие сдвигают кризис смысла с
                седьмого года на девятый.
              </p>
            </div>
            <div className="faq-item">
              <h3>Кризис — это конец отношений?</h3>
              <p>
                Нет. Кризис — это точка, где старые договорённости перестают работать и
                нужны новые. Пары распадаются не от кризисов, а от нежелания их обсуждать.
              </p>
            </div>
            <div className="faq-item">
              <h3>Это семейная терапия?</h3>
              <p>
                Нет. Материал носит развлекательный характер и не заменяет работу с
                психологом или семейным терапевтом.
              </p>
            </div>
          </div>
        </section>

        <section className="narrow" style={{ marginTop: 48, textAlign: 'center' }}>
          <a className="btn-primary" href="#form" style={{ maxWidth: 380, margin: '0 auto' }}>
            Рассчитать кризисные точки
            <ArrowRight size={18} strokeWidth={2} />
          </a>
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
          {SITE.name} — развлекательный сервис. Материалы не являются психологической или
          семейной консультацией.
        </p>
      </footer>
    </>
  );
}
