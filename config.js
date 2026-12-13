// URL опубликованного Google Apps Script уже настроен.
// Не вставляйте пароли, OAuth-токены или секретные ключи.
window.SURVEY_CONFIG = {
  // Публичный ключ карты с ограничением домена shumeykor.github.io.
  maptilerApiKey: "U2OHsrezTz7orqhfuhdq",
  endpoint: "https://script.google.com/macros/s/AKfycbxuqDfhXy3u4zBaYj_6yyTlZW0iCuUPOioMmJQP7M41wxuzTkmnFAQqxSXAwIpUSGfe/exec",
  imageryUrl: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  labelsUrl: "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}",
  // Приблизительные позиции подписей: медианы координат объектов с соответствующими адресами из базы проекта.
  orientationLabels: [["Покровка", 55.75925, 37.64537, true], ["Маросейка", 55.7577, 37.6349, false], ["Солянка", 55.75361, 37.63834, true], ["Старая Басманная", 55.76689, 37.66282, true], ["Новая Басманная", 55.76952, 37.66189, false], ["Бауманская", 55.76716, 37.6818, true], ["Бакунинская", 55.77891, 37.69118, true], ["Казакова", 55.76287, 37.66128, false], ["Земляной Вал", 55.75844, 37.65863, true], ["Новорязанская", 55.77224, 37.66631, false], ["Радио", 55.76391, 37.67248, false], ["Большая Почтовая", 55.77808, 37.69683, false], ["Переведеновский пер.", 55.77952, 37.68988, true], ["Чистопрудный бульвар", 55.76133, 37.64462, false], ["Ольховская", 55.77494, 37.66928, false], ["Спартаковская", 55.77673, 37.67907, false], ["Покровский бульвар", 55.75571, 37.64708, false], ["Мясницкая", 55.76543, 37.63863, false]]
};
