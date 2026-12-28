// เว็บทดลองฉาก journey หน้าแรก (วันละ 1 เม็ด → เม็ดไหลลงหลอดอาหาร → เส้นเลือด → ร่างกาย)
// ทำที่นี่จนเจ้าของงานพอใจ แล้วค่อยย้ายโค้ดกลับเข้า betaoilV2 (src/components/home/* ใช้ไฟล์ชุดเดียวกัน)
import { defineConfig } from 'astro/config';
export default defineConfig({
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  vite: { define: { __ASSET_V__: JSON.stringify('journey') } },
});
