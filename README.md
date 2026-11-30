# Battle Arena Online

Bu, telefonda və kompüter brauzerində işləyən 2 nəfərlik 3D multiplayer prototipidir.

## Nələr var?
- Otaq yaratmaq və 5 simvollu kodla qoşulmaq
- Eyni otaqda maksimum 2 oyunçu
- Sadə 3D ada, ağaclar və daxmalar
- Mobil joystick, dönmə və enerji atəşi düyməsi
- Can sistemi və raundun qalibi
- Klaviatura ilə WASD / ox düymələri dəstəyi

## Vacib
Bu ilkin prototipdir. Real silah simulyasiyası deyil; fantastik enerji mərmisi istifadə edir. Oyunçuların eyni anda qoşulması üçün server internetdə yerləşdirilməlidir. Təkcə HTML faylını telefonda açmaq online multiplayer yaratmır.

## Serveri kompüterdə işə salmaq
1. Node.js quraşdır.
2. Layihə qovluğunda terminal aç.
3. `npm install`
4. `npm start`
5. Brauzerdə `http://localhost:3000` aç.

## Pulsuz hosta yerləşdirmə (məsələn Render)
1. Layihəni GitHub-a yüklə.
2. Render-də yeni Web Service yarat və GitHub repositoriyasını seç.
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Deploy tamamlandıqdan sonra Render-in verdiyi HTTPS ünvanını aç.
6. Hər iki oyunçu həmin eyni ünvana daxil olsun. Birinci otaq yaratsın, kodu ikinciyə göndərsin.

## Telefonla işləmək
Telefonla kodu redaktə etmək mümkündür, amma serveri quraşdırmaq və GitHub/Render-ə yükləmək kompüterdə daha rahatdır. Telefonda brauzer vasitəsilə host xidmətinin saytından da bu addımları etmək olar.

## Məhdudiyyətlər / növbəti inkişaf
Bu, ilk oynana bilən prototipdir. Hazırda atəşin məsafə yoxlaması serverdə sadə arcade qaydası ilə aparılır. Sonrakı mərhələdə inventar, silah seçimi, animasiyalar, səs, təhlükəsiz zonanın daralması, lobby və daha güclü server yoxlaması əlavə edilə bilər.
