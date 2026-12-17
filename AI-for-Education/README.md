# 🌐 Network Puzzle Simulator (AI for Education)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Google Sheets](https://img.shields.io/badge/Google_Sheets-34A853?style=flat-square&logo=googlesheets&logoColor=white)
![Google Apps Script](https://img.shields.io/badge/Apps_Script-4285F4?style=flat-square&logo=google&logoColor=white)

> **ที่มาของโปรเจกต์:** ส่วนหนึ่งของการเข้าอบรมในหัวข้อ **"เทคโนโลยีปัญญาประดิษฐ์เพื่อการศึกษา"**
> 👨‍🏫 **วิทยากร:** คุณสงกรานต์ คำลือ

---

## 📖 ภาพรวมโปรเจกต์ (Project Overview)
**Network Puzzle Simulator** เป็นเกมจำลองการวางระบบเครือข่ายคอมพิวเตอร์ (Computer Network) และความมั่นคงปลอดภัยทางไซเบอร์ (Cybersecurity) แบบอินเทอร์แอคทีฟ เพื่อใช้เป็นสื่อการเรียนการสอน ผู้เล่นจะได้ฝึกออกแบบเครือข่ายตั้งแต่การลากสายเคเบิลพื้นฐาน, Switching, Routing, Wi-Fi AP ไปจนถึงการวาง Firewall และ IDS เพื่อป้องกันการโจมตีจากแฮกเกอร์

> 🎮 **ทดลองเล่นออนไลน์:** [เปิด Network Puzzle Simulator](https://zismaildev.github.io/Workshop/AI-for-Education/game.html)

### 🌟 ฟีเจอร์หลัก (Features)
- **โหมดเนื้อหา (Chapters 1–4):** เรียนรู้เครือข่ายแบบค่อยเป็นค่อยไป (LAN, Switching, Routing, Cyber Security)
- **โหมดอิสระ (Sandbox):** ทดลองวางอุปกรณ์และจำลองการรับส่งแพ็กเก็ตได้อิสระ
- **ภารกิจสุ่ม (Endless Mode):** สุ่มด่านต่อเนื่องพร้อมจับเวลา 60 วินาที และคำนวณคะแนนความคุ้มค่าของการใช้อุปกรณ์
- **ระบบบัญชีและจัดอันดับ (Student Profiles & Leaderboard):** สมัครสมาชิกอัตโนมัติและเก็บคะแนนสะสมผ่าน Google Sheets
- **แดชบอร์ดคุณครู (Teacher Dashboard):** ดูภาพรวมคะแนนและประเมินระดับความเข้าใจของนักเรียนแบบเรียลไทม์

---

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)
| ส่วนประกอบ | เทคโนโลยี | หน้าที่ |
| :--- | :--- | :--- |
| **Frontend** | HTML5 Canvas, CSS3, Vanilla JavaScript | แสดงผล UI, กระดานจำลองเครือข่าย และ Simulation Engine |
| **Backend API** | Google Apps Script (`Code.gs`) | จัดการ Login, สมัครสมาชิก, บันทึกคะแนน และดึงรายชื่อผู้ใช้ |
| **Database** | Google Sheets (แท็บ `Users`) | เก็บข้อมูลบัญชีผู้ใช้และคะแนนสะสม |

---

## 💻 สิ่งที่ต้องมี (Prerequisites)
- เว็บเบราว์เซอร์สมัยใหม่ (Chrome, Edge, Brave, Firefox ฯลฯ)
- บัญชี Google (กรณีต้องการตั้งค่า Google Sheets และ Apps Script ของตัวเอง)

---

## 🚀 วิธีการติดตั้งและใช้งาน (Installation & Running Guide)

### 1. ตั้งค่า Google Sheets และ Apps Script
1. สร้างไฟล์ Google Sheets ใหม่ที่ [sheets.google.com](https://sheets.google.com)
2. ไปที่เมนู **ส่วนขยาย (Extensions) ➔ Apps Script**
3. นำโค้ดทั้งหมดจากไฟล์ [`Code.gs`](./Code.gs) ไปวางแทนโค้ดเดิมแล้วกด **บันทึก**
   - *(หากสร้าง Apps Script แยกจากไฟล์ชีต ให้ใส่ Spreadsheet ID ลงในตัวแปร `SPREADSHEET_ID`)*
4. กด **ทำให้ใช้งานได้ (Deploy) ➔ การทำให้ใช้งานได้รายการใหม่ (New deployment) ➔ เว็บแอป (Web app)**
   - **ดำเนินการในฐานะ (Execute as):** `ฉัน (Me)`
   - **ผู้ที่มีสิทธิ์เข้าถึง (Who has access):** `ทุกคน (Anyone)`
5. คัดลอก **Web App URL** ที่ลงท้ายด้วย `/exec`

### 2. เชื่อมต่อและเริ่มเล่น
1. เปิดไฟล์ [`game.html`](./game.html) และนำ Web App URL ไปใส่ในตัวแปร `GAS_API_URL`
2. ดับเบิลคลิกเปิด [`game.html`](./game.html) บนเบราว์เซอร์ (หรืออัปโหลดขึ้น GitHub Pages / Netlify) เพื่อเริ่มเล่นได้ทันที

> [!TIP]
> เมื่อเรียกใช้งานครั้งแรก สคริปต์ใน `Code.gs` จะสร้างแท็บ **`Users`** พร้อมหัวตาราง `username | password | role | score` และบัญชีคุณครู (`teacher` / `1234`) ให้อัตโนมัติ

### 🔑 บัญชีทดสอบ (Default Accounts)
- **นักเรียน (Student):** กรอก Username และ Password อะไรก็ได้ (หากยังไม่มีบัญชี ระบบจะสมัครให้อัตโนมัติ)
- **คุณครู (Teacher):** Username: `teacher` | Password: `1234` (เข้าสู่หน้า Teacher Dashboard)

---

## 💡 สิ่งที่ได้เรียนรู้ (Key Learnings / Takeaway)
- **AI-Assisted EdTech Development:** การประยุกต์ใช้ AI ช่วยออกแบบและพัฒนาสื่อการเรียนการสอนเชิงโต้ตอบได้อย่างรวดเร็ว
- **Network & Security Simulation:** การจำลองเส้นทางเครือข่ายด้วยอัลกอริทึม BFS (Shortest Path), การเชื่อมต่อไร้สาย (AP–Laptop) และกลไกการป้องกันของ Firewall / IDS
- **Serverless with Google Sheets:** การย้าย Backend จาก Node.js (`Express` + `users.json`) มาใช้ Google Apps Script + Google Sheets พร้อมแก้ปัญหา CORS Preflight ด้วย `text/plain` และป้องกัน Race Condition ด้วย `LockService`

---

## 📁 โครงสร้างไฟล์
- `game.html` — หน้าเกมและระบบจำลองเครือข่ายทั้งหมด (Single-file Frontend)
- `Code.gs` — สคริปต์ Backend สำหรับ Google Apps Script
- `LICENSE` — สัญญาอนุญาตใช้งานโปรเจกต์
