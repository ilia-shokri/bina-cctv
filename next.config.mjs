/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  
  // ۱. به Next.js می‌گوید خروجی را به صورت فایل‌های استاتیک (پوشه out) تولید کند
  output: 'export',
  
  // ۲. پیشوند مسیر را تنظیم می‌کند (نام پوشه‌ای که در public_html می‌سازید)
  basePath: '/newsite',
  
  // ۳. اگر از تگ <Image> در پروژه استفاده کرده‌اید، این خط را اضافه کنید تا در حالت استاتیک خطا ندهد
  images: {
    unoptimized: true,
  },
};

export default nextConfig;