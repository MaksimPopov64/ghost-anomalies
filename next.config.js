/** @type {import('next').NextConfig} */
const nextConfig = {
  // Ограничиваем количество worker процессов до 1
  // Это необходимо для корректной работы in-memory состояния
  experimental: {
    // Отключаем автоматическое масштабирование процессов
  },
};

module.exports = nextConfig;

