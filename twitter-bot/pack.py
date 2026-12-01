"""Build the zip to upload to the Chrome Web Store.

Usage: python3 -I pack.py

Writes dist/x-auto-follow-<version>.zip with only the files the extension runs.
The manifest "key" is left out of the zip: it pins the extension ID for unpacked
development, and the store assigns its own ID and rejects an upload that carries one.
"""
import json
import os
import zipfile

here = os.path.dirname(os.path.abspath(__file__))
FILES = [
    'background.js', 'config.js', 'state.js', 'popup.html', 'popup.js',
    'dashboard.html', 'dashboard.js', 'ui.css',
    'icons/icon16.png', 'icons/icon32.png', 'icons/icon48.png', 'icons/icon128.png',
]

with open(os.path.join(here, 'manifest.json')) as f:
    manifest = json.load(f)
manifest.pop('key', None)

os.makedirs(os.path.join(here, 'dist'), exist_ok=True)
out = os.path.join(here, 'dist', f"x-auto-follow-{manifest['version']}.zip")
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
    z.writestr('manifest.json', json.dumps(manifest, indent=2) + '\n')
    for name in FILES:
        z.write(os.path.join(here, name), name)
print(out)
