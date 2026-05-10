import type { Metadata } from 'next';
import { publicBusinessProfile, publicPhones } from '@/content/business';
import { telHref } from '@/content/site';

export const metadata: Metadata = {
  title: 'Политика конфиденциальности',
  description: 'Как Орша Шар обрабатывает персональные данные и техническую информацию.',
};

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="section__head">
        <h1 className="section__title">Политика конфиденциальности</h1>
        <p className="section__subtitle">
          Мы используем минимум данных, чтобы связаться по заказу и сохранить макет надписи.
        </p>
      </div>

      <div className="panel prose">
        <h2>Какие данные мы собираем</h2>
        <ul>
          <li>
            <strong>Имя и контакт</strong> — если вы используете конструктор надписи. Данные нужны,
            чтобы мы могли связаться по заказу.
          </li>
          <li>
            <strong>Технические данные</strong> — cookies и localStorage для работы сайта и
            сохранения сессии.
          </li>
          <li>
            <strong>Данные аналитики</strong> — обезличенная статистика о посещениях и действиях на
            сайте через Яндекс.Метрику и Google Analytics (cookie, IP-адрес, страницы, устройство и
            браузер).
          </li>
        </ul>

        <h2>Как и где хранятся данные</h2>
        <p>
          Имя и контакт сохраняются в вашем браузере (localStorage). Мы не передаём эти данные
          третьим лицам. При экспорте файлов на сервер отправляются только файлы макета и
          технические параметры без персональных данных.
        </p>
        <p>
          Данные аналитики обрабатываются сервисами Яндекс.Метрика и Google Analytics и используются
          только для статистики и улучшения сайта. Эти сервисы могут хранить информацию на своих
          серверах согласно своим политикам.
        </p>

        <h2>Как удалить данные</h2>
        <p>
          Вы можете очистить данные браузера (cookies/localStorage) или написать нам для удаления
          данных.
        </p>

        <h2>Cookies</h2>
        <p>
          Cookies — небольшие технические файлы, которые браузер сохраняет на устройстве. Они нужны
          для корректной работы сайта (например, чтобы работало меню и защита от повторной отправки
          форм). Также используются аналитические cookies Яндекс.Метрики и Google Analytics.
        </p>
        <p>
          Вы можете отключить cookies в настройках браузера или ограничить аналитику с помощью
          инструментов сервисов: Яндекс.Метрика —{' '}
          <a href="https://yandex.ru/support/metrica/general/opt-out.html">инструкция</a>, Google
          Analytics —<a href="https://tools.google.com/dlpage/gaoptout">отключение</a>.
        </p>

        <h2>Аналитика</h2>
        <p>
          Мы используем Яндекс.Метрику и Google Analytics для сбора обезличенной статистики. Эти
          сервисы могут устанавливать cookies, собирать IP-адрес, тип устройства, браузер и
          поведение на сайте. Использование этих данных регулируется их политиками:
          <a href="https://yandex.ru/legal/confidential/">Яндекс</a> и{' '}
          <a href="https://policies.google.com/privacy">Google</a>.
        </p>

        <h2>Контакты</h2>
        <p>
          По вопросам можно написать на почту:{' '}
          <a href="mailto:orsha.shar@gmail.com">orsha.shar@gmail.com</a>
        </p>
        <ul>
          {publicPhones.map((phone) => (
            <li key={phone.number}>
              <a href={telHref(phone.number)}>
                <strong>{phone.label}</strong>: {phone.number}
              </a>
            </li>
          ))}
          <li>
            <strong>Адрес:</strong> {publicBusinessProfile.address.full}
          </li>
          <li>
            <strong>Часы работы:</strong> {publicBusinessProfile.openingHours.text}
          </li>
        </ul>
      </div>
    </section>
  );
}
