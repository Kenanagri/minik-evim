import fs from 'node:fs';
import path from 'node:path';

const manifestPath = path.join('android', 'app', 'src', 'main', 'AndroidManifest.xml');
if (!fs.existsSync(manifestPath)) {
  throw new Error(`AndroidManifest.xml bulunamadi: ${manifestPath}`);
}

let xml = fs.readFileSync(manifestPath, 'utf8');
if (!xml.includes('android:screenOrientation')) {
  xml = xml.replace(
    /<activity([\s\S]*?)android:name="\.MainActivity"/,
    '<activity$1android:name=".MainActivity" android:screenOrientation="sensorLandscape"'
  );
  fs.writeFileSync(manifestPath, xml, 'utf8');
  console.log('AndroidManifest.xml yatay ekran (sensorLandscape) olarak guncellendi.');
} else {
  console.log('AndroidManifest.xml zaten screenOrientation iceriyor.');
}

const androidHome = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT || '';
if (androidHome) {
  const localProps = path.join('android', 'local.properties');
  fs.writeFileSync(localProps, `sdk.dir=${androidHome}\n`, 'utf8');
  console.log(`local.properties yazildi: sdk.dir=${androidHome}`);
}
