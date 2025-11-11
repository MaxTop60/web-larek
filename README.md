# Проектная работа "Веб-ларек"

Стек: HTML, SCSS, TS, Webpack

Структура проекта:
- src/ — исходные файлы проекта
- src/components/ — папка с JS компонентами
- src/components/base/ — папка с базовым кодом

Важные файлы:
- src/pages/index.html — HTML-файл главной страницы
- src/types/index.ts — файл с типами
- src/index.ts — точка входа приложения
- src/scss/styles.scss — корневой файл стилей
- src/utils/constants.ts — файл с константами
- src/utils/utils.ts — файл с утилитами

## Установка и запуск
Для установки и запуска проекта необходимо выполнить команды

```
npm install
npm run start
```

или

```
yarn
yarn start
```
## Сборка

```
npm run build
```

или

```
yarn build
```

## Проектирование

### Основные типы данных
* **TUserData** - данные, выбранные пользователем для заказа (контакты, адрес, способ оплаты)
* **TProductItem** - товар
* **TCatalog** - каталог товаров
* **TBasket** - корзина
* **TOrder** - все данные, необходимые для заказа (**TuserData & TBasket**)

### UML-схема типов данных
![uml-types](./design/webLarekTypes.png)