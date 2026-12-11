import { useEffect, useState } from 'react';
import { FORM_ACTION } from '../config.js';

const SHOW_AFTER_MS = 60000;
const DISMISSED_KEY = 'feedbackDismissed';

// Модальна форма: відкривається сама через 1 хвилину, закривається кнопкою «Закрити»
function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!sessionStorage.getItem(DISMISSED_KEY)) setIsOpen(true);
    }, SHOW_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);

  function close() {
    setIsOpen(false);
    sessionStorage.setItem(DISMISSED_KEY, '1');
  }

  const field = 'w-full rounded-md border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-900';
  const button = 'rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700';

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-labelledby="feedback-title">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-gray-800">
        <div className="mb-4 flex items-center justify-between">
          <h2 id="feedback-title" className="text-lg font-semibold">Зворотний зв'язок</h2>
          <button type="button" onClick={close} className="text-gray-500 hover:text-gray-800 dark:hover:text-white">Закрити</button>
        </div>
        <form action={FORM_ACTION} method="POST" className="grid gap-3">
          <label className="grid gap-1">Ім'я<input name="name" autoComplete="name" required className={field} /></label>
          <label className="grid gap-1">Email<input name="email" type="email" autoComplete="email" required className={field} /></label>
          <label className="grid gap-1">Номер телефону<input name="phone" type="tel" autoComplete="tel" className={field} /></label>
          <label className="grid gap-1">Повідомлення<textarea name="message" rows="4" required className={field} /></label>
          <button type="submit" className={button}>Надіслати</button>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;
