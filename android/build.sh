#!/bin/bash
# Builds Temple.apk: copies the web app into assets, compiles, dexes, packages, aligns and signs.
set -e
cd "$(dirname "$0")"
SDK=/usr/lib/android-sdk/platforms/android-23/android.jar
rm -rf build assets && mkdir -p build/gen build/classes build/dex assets/www
cp -r ../fonts ../fonts.css assets/www/
# the app is the repository's index.html; Google Fonts (if linked) is swapped for the bundled fonts
python3 - <<'P'
import re
s=open('../index.html').read()
s=re.sub(r'<link rel="preconnect"[^>]*>\n','',s)
s=re.sub(r'<link href="https://fonts.googleapis.com[^>]*>','<link href="fonts.css" rel="stylesheet">',s)
open('assets/www/index.html','w').write(s)
P
aapt package -f -m -J build/gen -M AndroidManifest.xml -S res -I $SDK
javac -nowarn --release 8 -cp $SDK -d build/classes -sourcepath src:build/gen src/com/temple/disciplina/MainActivity.java build/gen/com/temple/disciplina/R.java 2>&1 | grep -v "^Picked up" || true
dalvik-exchange --dex --min-sdk-version=24 --output=build/dex/classes.dex build/classes
aapt package -f -M AndroidManifest.xml -S res -A assets -I $SDK -F build/unsigned.apk
(cd build/dex && aapt add ../unsigned.apk classes.dex >/dev/null)
zipalign -f -p 4 build/unsigned.apk build/aligned.apk
[ -f temple.keystore ] || keytool -genkeypair -keystore temple.keystore -alias temple -keyalg RSA -keysize 2048 -validity 10000 -storepass templeapp -keypass templeapp -dname "CN=Temple" 2>&1 | grep -v "^Picked up"
apksigner sign --ks temple.keystore --ks-pass pass:templeapp --key-pass pass:templeapp --out Temple.apk build/aligned.apk
apksigner verify --print-certs Temple.apk | head -2
cp Temple.apk ../Temple.apk && ls -la ../Temple.apk
