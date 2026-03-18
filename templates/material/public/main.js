export default {
    defaultTheme: 'light',
    iconLinks: [
      {
        icon: 'gitlab',
        href: 'https://git.pit.protei.ru/libraries/pit-infrastructure',
        title: 'GitLab'
      }
    ],
    start: () => {
      // Локализация интерфейса на русский
      const translations = {
        'In this article': 'В этой статье',
        'Filter by title': 'Фильтр по названию',
        'Search': 'Поиск',
        'No results found': 'Ничего не найдено',
        'Edit this page': 'Редактировать',
        'Dark': 'Тёмная',
        'Light': 'Светлая',
        'Auto': 'Авто',
        'Previous': 'Назад',
        'Next': 'Далее',
        'Table of Contents': 'Содержание',
        'Inheritance': 'Наследование',
        'Namespace': 'Пространство имён',
        'Assembly': 'Сборка',
        'Implements': 'Реализует',
        'Inherited Members': 'Унаследованные члены',
        'Parameters': 'Параметры',
        'Returns': 'Возвращает',
        'Type Parameters': 'Параметры типа',
        'Exceptions': 'Исключения',
        'Remarks': 'Примечания',
        'Examples': 'Примеры',
        'Fields': 'Поля',
        'Properties': 'Свойства',
        'Methods': 'Методы',
        'Events': 'События',
        'Constructors': 'Конструкторы',
        'Classes': 'Классы',
        'Structs': 'Структуры',
        'Interfaces': 'Интерфейсы',
        'Enums': 'Перечисления',
        'Delegates': 'Делегаты'
      };
  
      function translateNode(node) {
        const text = node.textContent.trim();
        if (translations[text]) {
          node.textContent = translations[text];
        }
      }
  
      function translatePage() {
        // Текстовые элементы
        document.querySelectorAll('h5, label, a, span, button, th, .lead')
          .forEach(translateNode);
  
        // Placeholder у инпутов
        document.querySelectorAll('input[placeholder]').forEach(el => {
          const ph = el.placeholder.trim();
          if (translations[ph]) {
            el.placeholder = translations[ph];
          }
        });
  
        // aria-label
        document.querySelectorAll('[aria-label]').forEach(el => {
          const label = el.getAttribute('aria-label').trim();
          if (translations[label]) {
            el.setAttribute('aria-label', translations[label]);
          }
        });
      }
  
      // Переводим после загрузки и при навигации
      translatePage();
      new MutationObserver(translatePage)
        .observe(document.body, { childList: true, subtree: true });
    }
  }
  
  