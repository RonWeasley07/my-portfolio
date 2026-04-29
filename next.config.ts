/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Shu qatorni qo'shing
  images: {
    unoptimized: true, // Static export uchun rasmlarni optimizatsiyasini o'chirish kerak
  },
};

export default nextConfig;