# Pigeon Club Results

مختلف کلبوں کے کبوتر ٹورنامنٹس کے لیے ویب ڈھانچہ۔

## فائلیں
- `index.html`: ٹورنامنٹس کی فہرست اور `Live` / `Upcoming` / `Completed` فلٹر
- `tournament.html`: منتخب ٹورنامنٹ (`?id=...`) کا لائیو لیڈر بورڈ
- `scoreHelper.js`: اڑان کے اوقات کا حساب اور رینکنگ

## Firestore ڈھانچہ
- Collection: `tournaments` (فیلڈز: `name`, `clubName`, `status`, `startTime`)
- Subcollection: `tournaments/{id}/participants` (فیلڈز: `name`, `clubName`, `startTime`, `landingTimes`)

## استعمال
1. `index.html` اور `tournament.html` میں اپنا `firebaseConfig` درج کریں۔
2. Firebase میں `Firestore Database` فعال کریں۔
3. GitHub Pages کے ذریعے ویب سائٹ لائیو رکھیں۔
