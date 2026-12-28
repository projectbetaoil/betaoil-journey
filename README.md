# betaoil-journey

เว็บทดลองฉาก journey ของหน้าแรก BetaOil: วันละ 1 เม็ด → เม็ดไหลลงหลอดอาหาร → เส้นเลือด (น้ำมันเบต้าออยล์ไหลเข้ามา) → ส่วนร่างกาย

- ฉาก: `src/components/home/SwallowScene.astro`, `BloodFlow.astro`, `BodyMap.astro` (ไฟล์ชุดเดียวกับ betaoilV2)
- น้ำมัน: หยดน้ำมันสีทองใสในฉากเส้นเลือดเอง (`src/scenes/bloodScene.ts`, ฉากสำรอง `bloodFlat.ts`)
- พอเจ้าของงานพอใจ ย้ายไฟล์ฉากกลับเข้า betaoilV2

```
npm install
npm run dev
```
