# Varishara — гид по практике Шанкха-пракшалана

Мобильное приложение (Expo SDK 51, React Native, TypeScript) для Android и iOS. Интерфейс на русском и английском языках.

## Сборка через GitHub Actions + EAS

### 1. Регистрация на expo.dev и получение EXPO_TOKEN
1. Зарегистрируйтесь на https://expo.dev/signup (бесплатно).
2. Откройте https://expo.dev/accounts/[ваш_логин]/settings/access-tokens.
3. Нажмите **Create token**, задайте имя (например, `github-actions`) и скопируйте токен.

### 2. Добавление секрета в GitHub
1. Загрузите содержимое этой папки в репозиторий GitHub.
2. Откройте **Settings → Secrets and variables → Actions → New repository secret**.
3. Name: `EXPO_TOKEN`, Secret: вставьте токен → **Add secret**.

### 3. Запуск сборки
- **Автоматически:** любой push в ветку `main` запускает оба workflow (Android и iOS).
- **Вручную:** вкладка **Actions** → выберите `Build Android (EAS)` или `Build iOS (EAS)` → **Run workflow** → выберите профиль.

При первом запуске шаг `eas init` создаст проект на expo.dev. Рекомендуется затем один раз выполнить локально `npx eas-cli init`, чтобы `projectId` записался в `app.json`, и закоммитить изменение.

Профили (`eas.json`):
- `production` — Android APK; iOS IPA для устройств (нужен платный Apple Developer аккаунт).
- `preview` — Android APK; iOS-сборка для симулятора (Apple аккаунт не нужен). По умолчанию iOS workflow использует `preview`.

**iOS на реальное устройство:** один раз выполните локально `npx eas-cli build --platform ios --profile production` — EAS попросит войти в Apple Developer аккаунт и создаст сертификаты. После этого сборки из GitHub Actions в режиме `--non-interactive` будут работать.

**Android:** keystore для подписи генерируется и хранится EAS автоматически. Если CI выдаст ошибку об отсутствии credentials, один раз выполните локально `npx eas-cli build --platform android`.

### 4. Где скачать APK / IPA
Workflow запускает сборку с флагом `--no-wait` (не тратит минуты GitHub). Готовые файлы появятся через 10–30 минут на странице:
`https://expo.dev/accounts/[ваш_логин]/projects/varishara/builds` — кнопка **Download** у нужной сборки. Для APK можно отсканировать QR-код телефоном.

### 5. Как изменить bundleId / package
В `app.json` измените:
- `expo.ios.bundleIdentifier` (сейчас `com.varishara.app`)
- `expo.android.package` (сейчас `com.varishara.app`)

Идентификатор должен быть уникальным (например, `com.вашеимя.varishara`, только латиница). После смены для iOS потребуется заново создать credentials.

## Локальный запуск
```bash
npm install
npx expo start
```
Отсканируйте QR-код приложением Expo Go.

## Структура
- `src/screens` — экраны: Disclaimer, Home, Onboarding, Practice, Complete
- `src/components` — TimerCircle, WaterCounter, ExerciseCard, CheckpointCard
- `src/i18n` — переводы `ru.ts` / `en.ts`
- `src/data/steps.ts` — упражнения и параметры практики
- `assets/` — иконка и сплэш (заглушки — замените на свои 1024×1024)

> ⚠️ Приложение не является медицинской рекомендацией.
