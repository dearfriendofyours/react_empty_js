module.exports = {
  plugins: {
    autoprefixer: {},
    "postcss-pxtorem": {
      // 1. Базовый размер шрифта (обычно 16px)
      rootValue: 16,

      // 2. Какие свойства конвертировать. ['*'] — все.
      // Можно уточнить: ['font-size', 'line-height', 'letter-spacing']
      propList: ["*"],

      // 3. Точность округления (5 знаков после запятой обычно достаточно)
      unitPrecision: 5,

      // 4. Игнорируемые селекторы (например, для сторонних библиотек)
      selectorBlackList: [/^html$/],

      // 5. Заменять px на rem или оставлять оба варианта?
      replace: true,

      // 6. Конвертировать ли значения внутри медиа-запросов?
      mediaQuery: true,

      // 7. Минимальное значение для конвертации (например, чтобы 1px не превращался в rem)
      minPixelValue: 2,

      // 8. Исключение файлов (например, папка node_modules)
      exclude: /node_modules/i,
    },
  },
};
